<?php

namespace Modules\TutorBooking\Models;

use App\Models\Instructor;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Modules\TutorBooking\Database\Factories\TutorProfileFactory;
use Modules\TutorBooking\Enums\TeachingStyle;
use Modules\TutorBooking\Enums\TutorStatus;

/**
 * @property int $id
 * @property int $user_id
 * @property int|null $instructor_id
 * @property string $slug
 * @property TutorStatus $status
 * @property TeachingStyle|null $teaching_style
 * @property int $hourly_rate_minor
 * @property int|null $trial_rate_minor
 * @property string $timezone
 * @property array<int, string>|null $languages
 * @property array<int, string>|null $best_for
 * @property Carbon|null $featured_until
 * @property User $user
 */
class TutorProfile extends Model
{
    use HasFactory;

    protected $table = 'tutoring_profiles';

    protected $fillable = [
        'user_id', 'instructor_id', 'slug', 'headline', 'bio', 'teaching_style', 'best_for',
        'experience_years', 'hourly_rate_minor', 'trial_rate_minor', 'timezone', 'country', 'city',
        'languages', 'intro_video_url', 'social_links', 'status', 'onboarding_step', 'submitted_at', 'approved_at',
        'rejection_reason', 'verified_at', 'featured_until', 'booking_mode', 'commission_override',
        'rating_avg', 'rating_count', 'sessions_completed', 'badge',
    ];

    protected $casts = [
        'status' => TutorStatus::class,
        'teaching_style' => TeachingStyle::class,
        'best_for' => 'array',
        'languages' => 'array',
        'social_links' => 'array',
        'submitted_at' => 'datetime',
        'approved_at' => 'datetime',
        'verified_at' => 'datetime',
        'featured_until' => 'datetime',
        'commission_override' => 'decimal:2',
        'rating_avg' => 'decimal:2',
    ];

    protected static function newFactory(): TutorProfileFactory
    {
        return TutorProfileFactory::new();
    }

    /**
     * A URL-safe slug that is unique among profiles.
     */
    public static function uniqueSlug(string $name): string
    {
        $base = Str::slug($name) ?: 'tutor';
        $slug = $base;
        $suffix = 2;

        while (static::query()->where('slug', $slug)->exists()) {
            $slug = $base.'-'.$suffix++;
        }

        return $slug;
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class);
    }

    public function subjects(): BelongsToMany
    {
        return $this->belongsToMany(Subject::class, 'tutoring_profile_subject', 'profile_id', 'subject_id')
            ->withPivot(['level', 'rate_override_minor'])
            ->withTimestamps();
    }

    public function credentials(): HasMany
    {
        return $this->hasMany(Credential::class, 'profile_id')->orderByDesc('year_to')->orderByDesc('year_from');
    }

    public function availabilityRules(): HasMany
    {
        return $this->hasMany(AvailabilityRule::class, 'profile_id')->orderBy('weekday')->orderBy('starts_at');
    }

    public function availabilityExceptions(): HasMany
    {
        return $this->hasMany(AvailabilityException::class, 'profile_id')->orderBy('date');
    }

    public function favourites(): HasMany
    {
        return $this->hasMany(Favourite::class, 'profile_id');
    }

    public function groupSessions(): HasMany
    {
        return $this->hasMany(GroupSession::class, 'profile_id')->orderBy('starts_at');
    }

    /**
     * Profiles students can find and book.
     */
    public function scopeApproved(Builder $query): Builder
    {
        return $query->where('status', TutorStatus::Approved->value);
    }

    public function isApproved(): bool
    {
        return $this->status === TutorStatus::Approved;
    }

    public function isFeatured(): bool
    {
        return $this->featured_until !== null && $this->featured_until->isFuture();
    }

    /**
     * Whether the tutor may still edit the profile (not waiting for review).
     */
    public function isEditable(): bool
    {
        return $this->status !== TutorStatus::Pending;
    }

    public function hourlyRate(): float
    {
        return $this->hourly_rate_minor / 100;
    }
}
