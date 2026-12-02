<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\LedgerEntry;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * CSV exports for the finance team.
 */
class ReportController extends Controller
{
    public function bookings(Request $request): StreamedResponse
    {
        [$from, $to] = $this->range($request);

        return $this->csv('tutoring-bookings', ['Booking', 'Status', 'Student', 'Tutor', 'Starts (UTC)', 'Minutes', 'Price', 'Tax', 'Commission', 'Tutor net', 'Currency', 'Refund %'], function (callable $write) use ($from, $to) {
            Booking::query()
                ->with(['student:id,name', 'profile.user:id,name'])
                ->whereBetween('starts_at', [$from, $to])
                ->orderBy('id')
                ->each(fn (Booking $booking) => $write([
                    $booking->uuid, $booking->status->value, $booking->student->name, $booking->profile->user->name,
                    $booking->starts_at->utc()->format('Y-m-d H:i'), $booking->duration_min,
                    $this->money($booking->price_minor), $this->money($booking->tax_minor),
                    $this->money($booking->commission_minor), $this->money($booking->tutor_net_minor),
                    $booking->currency, $booking->refund_percent,
                ]), 500);
        });
    }

    public function ledger(Request $request): StreamedResponse
    {
        [$from, $to] = $this->range($request);

        return $this->csv('tutoring-ledger', ['Date (UTC)', 'Account', 'Type', 'Amount', 'Currency', 'Booking', 'User'], function (callable $write) use ($from, $to) {
            LedgerEntry::query()
                ->whereBetween('created_at', [$from, $to])
                ->orderBy('id')
                ->each(fn (LedgerEntry $entry) => $write([
                    $entry->created_at->utc()->format('Y-m-d H:i'), $entry->account, $entry->type,
                    $this->money($entry->amount_minor), $entry->currency, $entry->booking_id, $entry->user_id,
                ]), 500);
        });
    }

    /**
     * @return array{0: Carbon, 1: Carbon}
     */
    private function range(Request $request): array
    {
        $data = $request->validate(['from' => ['nullable', 'date'], 'to' => ['nullable', 'date', 'after_or_equal:from']]);

        return [
            now()->parse($data['from'] ?? now()->subDays(30))->startOfDay(),
            now()->parse($data['to'] ?? now())->endOfDay(),
        ];
    }

    private function money(?int $minor): string
    {
        return $minor === null ? '' : number_format($minor / 100, 2, '.', '');
    }

    /**
     * @param  array<int, string>  $header
     * @param  callable(callable(array<int, mixed>): void): void  $rows
     */
    private function csv(string $name, array $header, callable $rows): StreamedResponse
    {
        return response()->streamDownload(function () use ($header, $rows) {
            $out = fopen('php://output', 'w');

            fputcsv($out, $header);
            $rows(fn (array $row) => fputcsv($out, array_map([$this, 'safe'], $row)));

            fclose($out);
        }, $name.'-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /**
     * Names are user input; stop a spreadsheet from running one as a formula.
     */
    private function safe(mixed $cell): mixed
    {
        return is_string($cell) && $cell !== '' && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true) ? "'".$cell : $cell;
    }
}
