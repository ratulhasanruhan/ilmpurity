<?php

namespace Modules\TutorBooking\Support;

use Modules\TutorBooking\Enums\TutorBadge;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * Shapes a profile for the frontend. Nothing private (email, documents,
 * review state) ever leaves through these arrays.
 */
class TutorPresenter
{
    /**
     * Compact form for directory cards.
     *
     * @return array<string, mixed>
     */
    public static function card(TutorProfile $profile, bool $isFavourite = false): array
    {
        $rating = (float) $profile->rating_avg;

        return [
            'slug' => $profile->slug,
            'name' => $profile->user->name,
            'photo' => $profile->user->photo,
            'headline' => $profile->headline,
            'country' => $profile->country,
            'languages' => $profile->languages ?? [],
            'hourly_rate' => $profile->hourlyRate(),
            'trial_rate' => $profile->trial_rate_minor !== null ? $profile->trial_rate_minor / 100 : null,
            'rating' => $rating,
            'rating_count' => $profile->rating_count,
            'sessions_completed' => $profile->sessions_completed,
            'experience_years' => $profile->experience_years,
            'badge' => TutorBadge::earnedBy($profile->sessions_completed, $rating)->label(),
            'featured' => $profile->isFeatured(),
            'verified' => $profile->verified_at !== null,
            'subjects' => $profile->subjects->pluck('name')->all(),
            'is_favourite' => $isFavourite,
        ];
    }

    /**
     * Full public profile.
     *
     * @return array<string, mixed>
     */
    public static function detail(TutorProfile $profile, bool $isFavourite = false): array
    {
        return [
            ...self::card($profile, $isFavourite),
            'bio' => $profile->bio,
            'city' => $profile->city,
            'timezone' => $profile->timezone,
            'teaching_style' => $profile->teaching_style?->label(),
            'best_for' => $profile->best_for ?? [],
            'intro_video_url' => $profile->intro_video_url,
            'social_links' => $profile->social_links ?? [],
            'member_since' => $profile->approved_at?->year,
            'subject_details' => $profile->subjects->map(fn ($subject) => [
                'id' => $subject->id,
                'name' => $subject->name,
                'slug' => $subject->slug,
                'level' => $subject->pivot->level,
                'rate' => $subject->pivot->rate_override_minor !== null ? $subject->pivot->rate_override_minor / 100 : null,
            ])->values()->all(),
            'credentials' => $profile->credentials->map(fn ($credential) => [
                'type' => $credential->type->value,
                'title' => $credential->title,
                'institution' => $credential->institution,
                'year_from' => $credential->year_from,
                'year_to' => $credential->year_to,
                'description' => $credential->description,
                'verified' => $credential->verified_at !== null,
            ])->values()->all(),
        ];
    }
}
