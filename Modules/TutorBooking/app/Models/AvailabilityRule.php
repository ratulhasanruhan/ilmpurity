<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\TutorBooking\Database\Factories\AvailabilityRuleFactory;

/**
 * A weekly opening window in the tutor's own time zone (0 = Sunday).
 *
 * @property int $weekday
 * @property string $starts_at HH:MM:SS
 * @property string $ends_at HH:MM:SS
 */
class AvailabilityRule extends Model
{
    use HasFactory;

    protected $table = 'tutoring_availability_rules';

    protected $fillable = ['profile_id', 'weekday', 'starts_at', 'ends_at'];

    protected static function newFactory(): AvailabilityRuleFactory
    {
        return AvailabilityRuleFactory::new();
    }

    public function profile(): BelongsTo
    {
        return $this->belongsTo(TutorProfile::class, 'profile_id');
    }
}
