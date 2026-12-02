<?php

namespace Modules\TutorBooking\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A participant's first and latest arrival in a session room.
 */
class Attendance extends Model
{
    public $timestamps = false;

    protected $table = 'tutoring_attendances';

    protected $fillable = ['booking_id', 'user_id', 'role', 'first_joined_at', 'last_joined_at', 'joins'];

    protected $casts = ['first_joined_at' => 'datetime', 'last_joined_at' => 'datetime'];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
