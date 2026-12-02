<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Review;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * Reviews of tutors: only students who finished a session can write one, once.
 * The tutor's rating is kept on the profile so the directory can sort by it.
 */
class ReviewService
{
    /**
     * @throws BookingException
     */
    public function create(Booking $booking, User $student, int $rating, ?string $comment, ?bool $wouldRebook = null): Review
    {
        if (! $booking->isStudent($student)) {
            throw new BookingException('Only the student can review this session.');
        }

        if ($booking->status !== BookingStatus::Completed) {
            throw new BookingException('You can review a session once it is completed.');
        }

        if ($rating < 1 || $rating > 5) {
            throw new BookingException('Choose a rating from 1 to 5.');
        }

        return DB::transaction(function () use ($booking, $student, $rating, $comment, $wouldRebook) {
            if (Review::query()->where('booking_id', $booking->id)->lockForUpdate()->exists()) {
                throw new BookingException('You have already reviewed this session.');
            }

            $review = Review::create([
                'booking_id' => $booking->id,
                'profile_id' => $booking->profile_id,
                'student_id' => $student->id,
                'rating' => $rating,
                'comment' => $comment !== null && trim($comment) !== '' ? trim($comment) : null,
                'would_rebook' => $wouldRebook,
                'status' => Review::VISIBLE,
            ]);

            $this->refreshRating($booking->profile);

            return $review;
        });
    }

    /**
     * @throws BookingException
     */
    public function reply(Review $review, User $tutor, string $reply): Review
    {
        if ($review->profile->user_id !== $tutor->id) {
            throw new BookingException('Only the tutor can reply to this review.');
        }

        $review->update(['reply' => trim($reply), 'replied_at' => now()]);

        return $review;
    }

    public function setVisibility(Review $review, bool $visible): Review
    {
        $review->update(['status' => $visible ? Review::VISIBLE : Review::HIDDEN]);
        $this->refreshRating($review->profile);

        return $review;
    }

    /**
     * Recompute the average from the visible reviews. Also the repair path if
     * the stored figures ever drift.
     */
    public function refreshRating(TutorProfile $profile): void
    {
        $stats = Review::query()->visible()->where('profile_id', $profile->id)
            ->selectRaw('COUNT(*) as total, AVG(rating) as average')
            ->first();

        $profile->forceFill([
            'rating_count' => (int) $stats->total,
            'rating_avg' => $stats->total > 0 ? round((float) $stats->average, 2) : 0,
        ])->save();
    }
}
