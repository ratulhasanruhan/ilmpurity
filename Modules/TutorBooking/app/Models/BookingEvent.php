<?php

namespace Modules\TutorBooking\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\TutorBooking\Enums\BookingStatus;

/**
 * One row of a booking's audit trail. Rows are written once and never changed.
 */
class BookingEvent extends Model
{
    public const UPDATED_AT = null;

    protected $table = 'tutoring_booking_events';

    protected $fillable = ['booking_id', 'from_status', 'to_status', 'actor_id', 'actor_type', 'reason', 'meta'];

    protected $casts = [
        'from_status' => BookingStatus::class,
        'to_status' => BookingStatus::class,
        'meta' => 'array',
    ];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function actor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actor_id');
    }
}
