<?php

namespace Modules\TutorBooking\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Modules\TutorBooking\Database\Factories\BookingFactory;
use Modules\TutorBooking\Enums\BookingStatus;

/**
 * @property int $id
 * @property string $uuid
 * @property int $student_id
 * @property int $profile_id
 * @property BookingStatus $status
 * @property Carbon $starts_at
 * @property Carbon $ends_at
 * @property int $duration_min
 * @property int $list_price_minor
 * @property int $price_minor
 * @property int $tax_minor
 * @property string $currency
 * @property Carbon|null $hold_expires_at
 * @property Carbon|null $respond_by
 * @property TutorProfile $profile
 * @property User $student
 */
class Booking extends Model
{
    use HasFactory;

    protected $table = 'tutoring_bookings';

    protected $fillable = [
        'uuid', 'student_id', 'profile_id', 'subject_id', 'group_session_id', 'type', 'status', 'starts_at', 'ends_at', 'duration_min',
        'list_price_minor', 'price_minor', 'tax_minor', 'currency', 'is_trial', 'is_free_first', 'approval_mode',
        'hold_expires_at', 'respond_by', 'student_notes', 'meeting_provider', 'meeting_url', 'paid_at',
        'confirmed_at', 'completed_at', 'cancelled_at', 'cancelled_by', 'cancel_reason', 'refund_percent', 'refund_status',
        'payment_history_id', 'payment_transaction_id', 'reminded_24h_at', 'reminded_1h_at', 'recording_consent_at',
        'release_at', 'released_at', 'commission_minor', 'tutor_net_minor',
    ];

    protected $casts = [
        'status' => BookingStatus::class,
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'hold_expires_at' => 'datetime',
        'respond_by' => 'datetime',
        'paid_at' => 'datetime',
        'confirmed_at' => 'datetime',
        'completed_at' => 'datetime',
        'cancelled_at' => 'datetime',
        'recording_consent_at' => 'datetime',
        'release_at' => 'datetime',
        'released_at' => 'datetime',
        'reminded_24h_at' => 'datetime',
        'reminded_1h_at' => 'datetime',
        'is_trial' => 'boolean',
        'is_free_first' => 'boolean',
    ];

    protected static function booted(): void
    {
        static::creating(function (Booking $booking) {
            $booking->uuid ??= (string) Str::uuid();
        });
    }

    protected static function newFactory(): BookingFactory
    {
        return BookingFactory::new();
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function profile(): BelongsTo
    {
        return $this->belongsTo(TutorProfile::class, 'profile_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }

    public function groupSession(): BelongsTo
    {
        return $this->belongsTo(GroupSession::class, 'group_session_id');
    }

    public function events(): HasMany
    {
        return $this->hasMany(BookingEvent::class)->orderBy('id');
    }

    public function ledgerEntries(): HasMany
    {
        return $this->hasMany(LedgerEntry::class);
    }

    public function review(): HasOne
    {
        return $this->hasOne(Review::class);
    }

    public function recordings(): HasMany
    {
        return $this->hasMany(Recording::class);
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }

    public function rescheduleRequests(): HasMany
    {
        return $this->hasMany(RescheduleRequest::class)->latest('id');
    }

    /**
     * Bookings that occupy the tutor's calendar: confirmed, waiting for the
     * tutor, or an unpaid hold that has not expired yet. An expired hold stops
     * blocking the instant it expires, whether or not the tick has run.
     */
    public function scopeBlocking(Builder $query): Builder
    {
        return $query->where(function (Builder $query) {
            $query->whereIn('status', [BookingStatus::PendingApproval->value, BookingStatus::Confirmed->value])
                ->orWhere(function (Builder $held) {
                    $held->where('status', BookingStatus::Held->value)->where('hold_expires_at', '>', now());
                });
        });
    }

    public function scopeForParticipant(Builder $query, User $user): Builder
    {
        return $query->where(function (Builder $query) use ($user) {
            $query->where('student_id', $user->id)
                ->orWhereHas('profile', fn (Builder $profile) => $profile->where('user_id', $user->id));
        });
    }

    /**
     * Tax on the price at the site's current rate, in minor units.
     */
    public function expectedTaxMinor(): int
    {
        return (int) round($this->price_minor * (float) (app('system')->fields['selling_tax'] ?? 0) / 100);
    }

    public function isHoldExpired(): bool
    {
        return $this->status === BookingStatus::Held
            && $this->hold_expires_at !== null
            && $this->hold_expires_at->isPast();
    }

    public function isStudent(User $user): bool
    {
        return $this->student_id === $user->id;
    }

    public function isTutor(User $user): bool
    {
        return $this->profile->user_id === $user->id;
    }

    public function hoursUntilStart(?Carbon $now = null): float
    {
        return ($now ?? now())->diffInMinutes($this->starts_at, false) / 60;
    }

    public function price(): float
    {
        return $this->price_minor / 100;
    }
}
