<?php

namespace Modules\TutorBooking\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Modules\TutorBooking\Database\Factories\ReviewFactory;

/**
 * @property int $id
 * @property int $booking_id
 * @property int $profile_id
 * @property int $student_id
 * @property int $rating
 * @property string|null $comment
 * @property string|null $reply
 * @property Carbon|null $replied_at
 * @property string $status
 */
class Review extends Model
{
    use HasFactory;

    public const VISIBLE = 'visible';

    public const HIDDEN = 'hidden';

    protected $table = 'tutoring_reviews';

    protected $fillable = ['booking_id', 'profile_id', 'student_id', 'rating', 'comment', 'would_rebook', 'reply', 'replied_at', 'status'];

    protected $casts = ['would_rebook' => 'boolean', 'replied_at' => 'datetime'];

    protected static function newFactory(): ReviewFactory
    {
        return ReviewFactory::new();
    }

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function profile(): BelongsTo
    {
        return $this->belongsTo(TutorProfile::class, 'profile_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('status', self::VISIBLE);
    }
}
