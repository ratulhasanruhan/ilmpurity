<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\TutorBooking\Database\Factories\AvailabilityExceptionFactory;
use Modules\TutorBooking\Enums\AvailabilityExceptionKind;

/**
 * A one-off change to the weekly rules on a given date (tutor's time zone).
 *
 * @property string $date Y-m-d
 * @property AvailabilityExceptionKind $kind
 * @property string|null $starts_at HH:MM:SS, null for the whole day
 * @property string|null $ends_at HH:MM:SS, null for the whole day
 */
class AvailabilityException extends Model
{
    use HasFactory;

    protected $table = 'tutoring_availability_exceptions';

    protected $fillable = ['profile_id', 'date', 'kind', 'starts_at', 'ends_at', 'note'];

    protected $casts = [
        'kind' => AvailabilityExceptionKind::class,
        'date' => 'date:Y-m-d',
    ];

    protected static function newFactory(): AvailabilityExceptionFactory
    {
        return AvailabilityExceptionFactory::new();
    }

    public function profile(): BelongsTo
    {
        return $this->belongsTo(TutorProfile::class, 'profile_id');
    }
}
