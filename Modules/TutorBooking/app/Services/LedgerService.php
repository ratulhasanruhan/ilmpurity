<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\LedgerEntry;

/**
 * The only writer of money movements. Every booking's story is told in three
 * possible steps, each recorded at most once:
 *
 *  - payment: the gateway's money lands in escrow (and tax is set aside);
 *  - refund:  part of it goes back to the student as credit;
 *  - release: the rest is split between the tutor and the platform commission.
 *
 * Each step posts lines that add up to zero, so the books always balance.
 */
class LedgerService
{
    public function __construct(private readonly TutoringSettings $settings) {}

    /**
     * Money arrived. A free booking moves nothing.
     */
    public function recordPayment(Booking $booking, bool $fromCredit = false): void
    {
        if ($booking->price_minor <= 0 || $this->has($booking, 'payment')) {
            return;
        }

        $this->post($booking, 'payment', [
            $fromCredit
                ? [LedgerEntry::CREDIT, -($booking->price_minor + $booking->tax_minor), $booking->student_id]
                : [LedgerEntry::GATEWAY, -($booking->price_minor + $booking->tax_minor), null],
            [LedgerEntry::ESCROW, $booking->price_minor, null],
            ...($booking->tax_minor > 0 ? [[LedgerEntry::TAX, $booking->tax_minor, null]] : []),
        ]);
    }

    /**
     * Give the student credit for a cancelled, paid booking, and release what
     * the tutor keeps. Safe to call twice.
     */
    public function recordCancellation(Booking $booking, int $refundPercent): void
    {
        if (! $this->has($booking, 'payment') || $this->has($booking, 'refund')) {
            return;
        }

        $refund = (int) round($booking->price_minor * $refundPercent / 100);
        $taxRefund = (int) round($booking->tax_minor * $refundPercent / 100);

        DB::transaction(function () use ($booking, $refund, $taxRefund) {
            $this->post($booking, 'refund', array_filter([
                $refund > 0 ? [LedgerEntry::ESCROW, -$refund, null] : null,
                $taxRefund > 0 ? [LedgerEntry::TAX, -$taxRefund, null] : null,
                $refund + $taxRefund > 0 ? [LedgerEntry::CREDIT, $refund + $taxRefund, $booking->student_id] : null,
            ]) ?: [[LedgerEntry::ESCROW, 0, null]]);

            $this->release($booking, $booking->price_minor - $refund);
        });
    }

    /**
     * Pay the tutor and the platform out of escrow. Defaults to the whole
     * price; a late cancellation releases only what was not refunded.
     */
    public function release(Booking $booking, ?int $amount = null): void
    {
        $amount ??= $booking->price_minor;

        if ($amount <= 0 || ! $this->has($booking, 'payment') || $this->has($booking, 'release')) {
            return;
        }

        $commission = (int) round($amount * $this->settings->commissionPercent() / 100);
        $net = $amount - $commission;

        DB::transaction(function () use ($booking, $amount, $commission, $net) {
            $this->post($booking, 'release', array_filter([
                [LedgerEntry::ESCROW, -$amount, null],
                $net > 0 ? [LedgerEntry::TUTOR, $net, $booking->profile->user_id] : null,
                $commission > 0 ? [LedgerEntry::COMMISSION, $commission, null] : null,
            ]));

            $booking->forceFill([
                'commission_minor' => $commission,
                'tutor_net_minor' => $net,
                'released_at' => now(),
            ])->save();
        });
    }

    /**
     * Refund a booking whose money was already released: the tutor's share
     * and the commission are taken back and the student gets credit,
     * including the tax still set aside. Once per booking. The tutor's
     * balance can go negative, which blocks further withdrawals until
     * future earnings cover it.
     *
     * @throws BookingException
     */
    public function clawback(Booking $booking, User $admin, string $reason): void
    {
        if (! $this->has($booking, 'release') || $booking->tutor_net_minor === null) {
            throw new BookingException('Nothing has been released for this booking.');
        }

        DB::transaction(function () use ($booking, $admin, $reason) {
            if ($this->has($booking, 'clawback')) {
                throw new BookingException('This booking was already refunded.');
            }

            $net = (int) $booking->tutor_net_minor;
            $commission = (int) $booking->commission_minor;
            $tax = (int) LedgerEntry::query()->where('booking_id', $booking->id)->where('account', LedgerEntry::TAX)->sum('amount_minor');
            $meta = ['admin_id' => $admin->id, 'reason' => $reason];

            $this->post($booking, 'clawback', array_filter([
                $net > 0 ? [LedgerEntry::TUTOR, -$net, $booking->profile->user_id] : null,
                $commission > 0 ? [LedgerEntry::COMMISSION, -$commission, null] : null,
                $tax > 0 ? [LedgerEntry::TAX, -$tax, null] : null,
                [LedgerEntry::CREDIT, $net + $commission + $tax, $booking->student_id],
            ]), $meta);
        });
    }

    /**
     * Bookings whose lines do not add up to zero. Should always be empty.
     *
     * @return array<int, int> booking id => imbalance in minor units
     */
    public function unbalancedBookings(): array
    {
        return LedgerEntry::query()
            ->whereNotNull('booking_id')
            ->groupBy('booking_id')
            ->havingRaw('SUM(amount_minor) != 0')
            ->selectRaw('booking_id, SUM(amount_minor) as imbalance')
            ->pluck('imbalance', 'booking_id')
            ->map(fn ($value) => (int) $value)
            ->all();
    }

    /**
     * Balance of every account across the whole book.
     *
     * @return array<string, int>
     */
    public function accountTotals(): array
    {
        return LedgerEntry::query()
            ->groupBy('account')
            ->selectRaw('account, SUM(amount_minor) as total')
            ->pluck('total', 'account')
            ->map(fn ($value) => (int) $value)
            ->all();
    }

    /**
     * What a tutor has earned that is free to withdraw, in minor units. The
     * payout system deducts what was already paid out.
     */
    public function releasedEarningsMinor(int $userId): int
    {
        return (int) LedgerEntry::query()
            ->where('user_id', $userId)
            ->where('account', LedgerEntry::TUTOR)
            ->sum('amount_minor');
    }

    public function creditMinor(int $userId): int
    {
        return (int) LedgerEntry::query()
            ->where('user_id', $userId)
            ->where('account', LedgerEntry::CREDIT)
            ->sum('amount_minor');
    }

    /**
     * Sum of every line of one booking; zero while the books balance.
     */
    public function balanceOf(Booking $booking): int
    {
        return (int) LedgerEntry::query()->where('booking_id', $booking->id)->sum('amount_minor');
    }

    private function has(Booking $booking, string $type): bool
    {
        return LedgerEntry::query()->where('booking_id', $booking->id)->where('type', $type)->exists();
    }

    /**
     * @param  array<int, array{0: string, 1: int, 2: int|null}>  $lines
     * @param  array<string, mixed>|null  $meta
     */
    private function post(Booking $booking, string $type, array $lines, ?array $meta = null): void
    {
        foreach ($lines as [$account, $amount, $userId]) {
            LedgerEntry::create([
                'account' => $account,
                'type' => $type,
                'amount_minor' => $amount,
                'currency' => $booking->currency,
                'booking_id' => $booking->id,
                'user_id' => $userId,
                'meta' => $meta,
            ]);
        }
    }
}
