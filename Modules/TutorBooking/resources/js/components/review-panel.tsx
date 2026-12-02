import InputError from '@/components/input-error';
import RatingStars from '@/components/rating-stars';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { reply, store } from '@/routes/tutoring/reviews';
import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import StarInput from './star-input';

const ReviewForm = ({ bookingUuid }: { bookingUuid: string }) => {
   const form = useForm({ rating: 0, comment: '' });

   const submit = (event: FormEvent) => {
      event.preventDefault();
      form.post(store.url(bookingUuid), { preserveScroll: true });
   };

   return (
      <form onSubmit={submit} className="space-y-4">
         <div className="space-y-1.5">
            <Label>How was your session?</Label>
            <StarInput
               value={form.data.rating}
               onChange={(rating) => form.setData('rating', rating)}
            />
            <InputError message={form.errors.rating} />
         </div>
         <div className="space-y-1.5">
            <Label htmlFor="review-comment">
               Tell others about it (optional)
            </Label>
            <Textarea
               id="review-comment"
               rows={3}
               maxLength={1000}
               value={form.data.comment}
               onChange={(event) => form.setData('comment', event.target.value)}
            />
            <InputError message={form.errors.comment} />
         </div>
         <Button
            type="submit"
            disabled={form.processing || form.data.rating === 0}
         >
            Submit review
         </Button>
      </form>
   );
};

const ReplyForm = ({ reviewId }: { reviewId: number }) => {
   const form = useForm({ reply: '' });

   return (
      <form
         className="space-y-2"
         onSubmit={(event) => {
            event.preventDefault();
            form.post(reply.url(reviewId), { preserveScroll: true });
         }}
      >
         <Label htmlFor="review-reply">Reply</Label>
         <Textarea
            id="review-reply"
            rows={2}
            maxLength={1000}
            value={form.data.reply}
            onChange={(event) => form.setData('reply', event.target.value)}
         />
         <InputError message={form.errors.reply} />
         <Button
            type="submit"
            size="sm"
            disabled={form.processing || form.data.reply.trim() === ''}
         >
            Post reply
         </Button>
      </form>
   );
};

/**
 * The review of one session: a form for the student, the review itself, and
 * a reply box for the tutor.
 */
const ReviewPanel = ({
   bookingUuid,
   canReview,
   review,
}: {
   bookingUuid: string;
   canReview: boolean;
   review: TutoringBookingShowProps['review'];
}) => {
   if (!canReview && !review) {
      return null;
   }

   return (
      <Card>
         <CardHeader>
            <CardTitle className="text-base">Review</CardTitle>
         </CardHeader>
         <CardContent className="space-y-3 text-sm">
            {canReview && <ReviewForm bookingUuid={bookingUuid} />}
            {review && (
               <>
                  <RatingStars rating={review.rating} starClass="h-4 w-4" />
                  {review.comment && <p>{review.comment}</p>}
                  {review.reply ? (
                     <p className="border-l-2 pl-3 text-muted-foreground">
                        Tutor reply: {review.reply}
                     </p>
                  ) : (
                     review.can_reply && <ReplyForm reviewId={review.id} />
                  )}
               </>
            )}
         </CardContent>
      </Card>
   );
};

export default ReviewPanel;
