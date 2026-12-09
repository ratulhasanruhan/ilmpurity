<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Enums\GroupSessionStatus;

/**
 * @property int $id
 * @property string $uuid
 * @property int $profile_id
 * @property int|null $subject_id
 * @property string $title
 * @property string|null $description
 * @property Carbon $starts_at
 * @property Carbon $ends_at
 * @property int $duration_min
 * @property string $delivery
 * @property string|null $location
 * @property int $min_participants
 * @property int $max_participants
 * @property int $price_minor
 * @property string $currency
 * @property Carbon $booking_deadline
 * @property GroupSessionStatus $status
 * @property string|null $meeting_provider
 * @property string|null $meeting_url
 * @property TutorProfile $profile
 * @property Subject|null $subject
 */
class GroupSession extends Model
{
    protected $table = 'tutoring_group_sessions';

    protected $fillable = [
        'uuid', 'profile_id', 'subject_id', 'title', 'description', 'starts_at', 'ends_at',
        'duration_min', 'delivery', 'location', 'min_participants', 'max_participants',
        'price_minor', 'currency', 'booking_deadline', 'status', 'meeting_provider',
        'meeting_url', 'confirmed_at', 'cancelled_at', 'completed_at', 'cancel_reason',
    ];

    protected $casts = [
        'status' => GroupSessionStatus::class,
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'booking_deadline' => 'datetime',
        'confirmed_at' => 'datetime',
        'cancelled_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (GroupSession $session) {
            $session->uuid ??= (string) Str::uuid();
        });
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function profile(): BelongsTo
    {
        return $this->belongsTo(TutorProfile::class, 'profile_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'group_session_id');
    }

    /**
     * Seats that are spoken for: paid seats plus unexpired payment holds.
     * Callers must already hold the session row lock when writing.
     */
    public function blockingSeats(): int
    {
        return $this->bookings()->blocking()->count();
    }

    /**
     * Seats that are actually paid (confirmed or already completed).
     */
    public function paidSeats(): int
    {
        return $this->bookings()
            ->whereIn('status', [BookingStatus::Confirmed->value, BookingStatus::Completed->value])
            ->count();
    }

    public function seatsLeft(): int
    {
        return max(0, $this->max_participants - $this->blockingSeats());
    }

    /**
     * Whether a student could buy a seat right now.
     */
    public function isBookable(): bool
    {
        return in_array($this->status->value, GroupSessionStatus::bookable(), true)
            && $this->booking_deadline->isFuture()
            && $this->starts_at->isFuture()
            && $this->seatsLeft() > 0;
    }

    public function isOnline(): bool
    {
        return $this->delivery === 'online';
    }

    public function scopeBookable(Builder $query): Builder
    {
        return $query->whereIn('status', GroupSessionStatus::bookable())
            ->where('booking_deadline', '>', now())
            ->where('starts_at', '>', now());
    }
}
