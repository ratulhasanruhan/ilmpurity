interface TutoringBookingSettings {
   durations: number[];
   default_duration: number;
   hold_minutes: number;
   min_notice_minutes: number;
   buffer_minutes: number;
   early_join_minutes: number;
   no_show_grace_minutes: number;
   approval_mode: 'auto' | 'manual';
   request_response_hours: number;
   max_advance_days: number;
}

interface TutoringRefundTier {
   hours_before: number;
   refund_percent: number;
}

interface TutoringMoneySettings {
   escrow_buffer_days: number;
   commission_percent: number | null;
   refund_tiers: TutoringRefundTier[];
   free_first_session: boolean;
}

interface TutoringTutorSettings {
   applications_open: boolean;
}

interface TutoringSettings {
   booking: TutoringBookingSettings;
   tutors: TutoringTutorSettings;
   money: TutoringMoneySettings;
   sessions: { jitsi_domain: string };
   recordings: { enabled: boolean };
}

interface TutoringTickReport {
   ran_at: string;
   source: string;
   handled: Record<string, number>;
   errors: Record<string, string>;
   duration_ms: number;
}

interface TutoringSettingsPageProps extends SharedData {
   settings: TutoringSettings;
   options: {
      durations: number[];
      approvalModes: string[];
   };
   tick: {
      lastRun: TutoringTickReport | null;
   };
}

interface TutoringPaginator<T> {
   data: T[];
   links: { url: string | null; label: string; active: boolean }[];
   total: number;
   current_page: number;
   last_page: number;
}

interface TutorCardData {
   slug: string;
   name: string;
   photo: string | null;
   headline: string | null;
   country: string | null;
   languages: string[];
   hourly_rate: number;
   trial_rate: number | null;
   rating: number;
   rating_count: number;
   sessions_completed: number;
   experience_years: number;
   badge: string;
   featured: boolean;
   verified: boolean;
   subjects: string[];
   is_favourite: boolean;
}

interface TutorSubjectDetail {
   id: number;
   name: string;
   slug: string;
   level: string | null;
   rate: number | null;
}

interface TutorCredentialData {
   type: 'education' | 'experience' | 'certificate';
   title: string;
   institution: string | null;
   year_from: number | null;
   year_to: number | null;
   description: string | null;
   verified: boolean;
}

interface TutorDetailData extends TutorCardData {
   bio: string | null;
   city: string | null;
   timezone: string;
   teaching_style: string | null;
   best_for: string[];
   intro_video_url: string | null;
   member_since: number | null;
   social_links: Record<string, string>;
   subject_details: TutorSubjectDetail[];
   credentials: TutorCredentialData[];
}

interface TutorFacets {
   categories: {
      name: string;
      slug: string;
      subjects: { name: string; slug: string }[];
   }[];
   languages: string[];
}

interface TutorDirectoryFilters {
   q?: string;
   subject?: string;
   category?: string;
   language?: string;
   min_rate?: string | number;
   max_rate?: string | number;
   min_rating?: string | number;
   sort?: string;
}

interface TutorDirectoryProps extends SharedData {
   tutors: TutoringPaginator<TutorCardData>;
   facets: TutorFacets;
   filters: TutorDirectoryFilters;
   currency: string;
}

interface TutorShowProps extends SharedData {
   tutor: TutorDetailData;
   groupSessions: GroupSessionCard[];
   courses: {
      id: number;
      title: string;
      slug: string;
      thumbnail: string | null;
      price: number;
      discount_price: number | null;
      level: string | null;
   }[];
   booking: {
      durations: number[];
      defaultDuration: number;
      approvalMode: 'auto' | 'manual';
      maxAdvanceDays: number;
   };
   students: number;
   currency: string;
   isOwner: boolean;
   isPublished: boolean;
   reviews: TutoringReview[];
}

interface TutoringReview {
   id: number;
   rating: number;
   comment: string | null;
   reply: string | null;
   student: string;
   created_at: string;
}

interface AdminReviewRow {
   id: number;
   rating: number;
   comment: string | null;
   reply: string | null;
   status: 'visible' | 'hidden';
   tutor: string;
   student: string;
   created_at: string;
}

interface AdminReviewsProps extends SharedData {
   reviews: TutoringPaginator<AdminReviewRow>;
   status: string | null;
}

interface TutorSlot {
   starts_at: string;
   ends_at: string;
}

interface TutorSlotsResponse {
   timezone: string;
   duration: number;
   counts: Record<string, number>;
   date?: string;
   slots?: TutorSlot[];
}

interface TutoringSubjectsPageProps extends SharedData {
   categories: {
      name: string;
      slug: string;
      subjects: { name: string; slug: string; tutors_count: number }[];
   }[];
}

interface TutoringFavouritesProps extends SharedData {
   tutors: TutorCardData[];
   currency: string;
}

interface AdminSubject {
   id: number;
   name: string;
   slug: string;
   sort_order: number;
   is_active: boolean;
   tutors_count: number;
}

interface AdminSubjectCategory {
   id: number;
   name: string;
   slug: string;
   sort_order: number;
   is_active: boolean;
   subjects: AdminSubject[];
}

interface AdminSubjectsPageProps extends SharedData {
   categories: AdminSubjectCategory[];
}

interface AdminSubjectRequestRow {
   id: number;
   name: string;
   email: string;
   subject_name: string;
   details: string | null;
   status: string;
   admin_reply: string | null;
   created_at: string;
}

interface AdminSubjectRequestsPageProps extends SharedData {
   requests: TutoringPaginator<AdminSubjectRequestRow>;
   statuses: string[];
   filter: string | null;
}

interface AdminTutorRow {
   id: number;
   slug: string;
   name: string;
   email: string;
   headline: string | null;
   status: 'draft' | 'pending' | 'approved' | 'rejected' | 'suspended';
   hourly_rate: number;
   subjects: string[];
   submitted_at: string | null;
   rejection_reason: string | null;
   verified: boolean;
   featured: boolean;
   completeness: number;
}

interface AdminTutorsPageProps extends SharedData {
   tutors: TutoringPaginator<AdminTutorRow>;
   counts: Record<string, number>;
   filter: { status: string | null; search: string };
}

interface TutorEditableSubject {
   subject_id: number;
   level: string | null;
   rate: number | string;
}

interface TutorEditableCredential {
   type: 'education' | 'experience' | 'certificate';
   title: string;
   institution: string;
   year_from: number | null;
   year_to: number | null;
   description: string;
}

interface TutorEditableRule {
   weekday: number;
   starts_at: string;
   ends_at: string;
}

interface TutorEditableException {
   date: string;
   kind: 'blocked' | 'extra';
   starts_at: string;
   ends_at: string;
   note: string;
}

interface TutorEditableProfile {
   headline: string;
   bio: string;
   country: string;
   city: string;
   timezone: string;
   languages: string[];
   teaching_style: string | null;
   best_for: string[];
   experience_years: number;
   intro_video_url: string;
   social_links: Record<string, string>;
   hourly_rate: number | string;
   trial_rate: number | string;
   subjects: TutorEditableSubject[];
   credentials: TutorEditableCredential[];
   rules: TutorEditableRule[];
   exceptions: TutorEditableException[];
}

interface TutorProfileEditorProps extends SharedData {
   profile: TutorEditableProfile;
   status: 'draft' | 'pending' | 'approved' | 'rejected' | 'suspended';
   rejectionReason: string | null;
   slug: string;
   completeness: { percent: number; missing: Record<string, string> };
   applicationsOpen: boolean;
   options: {
      teachingStyles: { value: string; label: string }[];
      levels: string[];
      credentialTypes: string[];
      durations: number[];
      subjectGroups: {
         name: string;
         subjects: { id: number; name: string }[];
      }[];
   };
}

interface TutoringBookingSummary {
   uuid: string;
   type: 'single' | 'group';
   status:
      | 'held'
      | 'pending_approval'
      | 'confirmed'
      | 'completed'
      | 'cancelled';
   status_label: string;
   role: 'student' | 'tutor' | 'admin';
   with: { name: string; photo: string | null };
   tutor_slug: string;
   subject: string | null;
   group_session: {
      uuid: string;
      title: string;
      status: string;
   } | null;
   starts_at: string;
   ends_at: string;
   duration_min: number;
   price: number;
   list_price: number;
   currency: string;
   is_trial: boolean;
   is_free_first: boolean;
   hold_expires_at: string | null;
   respond_by: string | null;
}

interface TutoringBookingCreateProps extends SharedData {
   tutor: TutorCardData;
   slot: { starts_at: string; ends_at: string; duration: number };
   subjects: { id: number; name: string }[];
   subjectId: number | null;
   quote: {
      price: number;
      list_price: number;
      is_trial: boolean;
      is_free_first: boolean;
      currency: string;
      tax_rate: number;
   };
   booking: { approvalMode: 'auto' | 'manual'; holdMinutes: number };
}

interface TutorEarningsProps extends SharedData {
   isTutor: boolean;
   currency: string;
   released: number;
   commissionPercent: number;
   waiting: {
      uuid: string;
      student: string;
      amount: number;
      release_at: string | null;
   }[];
   recent: {
      uuid: string;
      student: string;
      amount: number;
      released_at: string;
   }[];
   payoutsUrl: string;
}

interface TutoringCheckoutProps extends SharedData {
   credit: { balance: number; covers: boolean };
   booking: TutoringBookingSummary;
   isFree: boolean;
   payUrl: string;
   approvalMode: 'auto' | 'manual';
   taxRate: number;
}

interface TutoringBookingsIndexProps extends SharedData {
   credit: number;
   currency: string;
   unpaid: TutoringBookingSummary[];
   upcoming: TutoringBookingSummary[];
   past: TutoringBookingSummary[];
}

interface TutoringBookingShowProps extends SharedData {
   booking: TutoringBookingSummary;
   notes: string | null;
   cancelReason: string | null;
   cancelledBy: string | null;
   refundPercent: number | null;
   can: {
      cancel: boolean;
      respond: boolean;
      reschedule: boolean;
      answerReschedule: boolean;
      pay: boolean;
      join: boolean;
      review: boolean;
   };
   room: { isOpen: boolean; opensAt: string };
   recording: {
      enabled: boolean;
      consent: boolean;
      canConsent: boolean;
      canAdd: boolean;
      items: {
         id: number;
         url: string;
         source: 'youtube' | 'link';
         can_remove: boolean;
      }[];
   };
   review: {
      id: number;
      rating: number;
      comment: string | null;
      reply: string | null;
      can_reply: boolean;
   } | null;
   refundIfCancelled: number | null;
   reschedule: {
      id: number;
      new_starts_at: string;
      new_ends_at: string;
      reason: string | null;
      expires_at: string;
      open: boolean;
   } | null;
   timeline: {
      status: string;
      reason: string | null;
      actor: string;
      at: string;
   }[];
   calendarUrl: string;
   durations: number[];
}

interface TutorBookingsPageProps extends SharedData {
   isTutor: boolean;
   requests: TutoringBookingSummary[];
   upcoming: TutoringBookingSummary[];
   past: TutoringBookingSummary[];
}

interface AdminFinanceBooking {
   uuid: string;
   status: string;
   student: string;
   tutor: string;
   price: number;
   tax: number;
   commission: number;
   tutor_net: number;
   released: boolean;
   clawed_back: boolean;
}

interface AdminFinanceProps extends SharedData {
   currency: string;
   accounts: Record<string, number>;
   balanced: boolean;
   unbalancedCount: number;
   bookings: TutoringPaginator<AdminFinanceBooking>;
}

interface AdminDashboardProps extends SharedData {
   days: number;
   currency: string;
   tutors: { approved: number; pending: number; suspended: number };
   funnel: {
      started: number;
      paid: number;
      completed: number;
      cancelled: number;
   };
   money: { volume: number; commission: number };
   rating: { average: number; count: number };
   health: {
      lastTick: TutoringTickReport | null;
      booksBalance: boolean;
   };
}

interface AdminBookingRow {
   uuid: string;
   status: TutoringBookingSummary['status'];
   status_label: string;
   student: string;
   tutor: string;
   starts_at: string;
   duration_min: number;
   price: number;
   currency: string;
   can_cancel: boolean;
}

interface AdminBookingsProps extends SharedData {
   bookings: TutoringPaginator<AdminBookingRow>;
   filters: { status?: string; q?: string; from?: string; to?: string };
   statuses: { value: string; label: string }[];
}

interface GroupSessionCard {
   uuid: string;
   title: string;
   status: 'open' | 'confirmed' | 'cancelled' | 'completed';
   status_label: string;
   tutor: { name: string; photo: string | null; slug: string };
   subject: string | null;
   starts_at: string;
   duration_min: number;
   delivery: 'online' | 'offline';
   location: string | null;
   price: number;
   currency: string;
   seats_paid: number;
   seats_total: number;
   min_participants: number;
   seats_left: number;
   booking_deadline: string;
   bookable: boolean;
}

interface GroupSessionDetail extends GroupSessionCard {
   description: string | null;
   cancel_reason: string | null;
   my_booking_uuid: string | null;
   meeting_url: string | null;
}

interface GroupSessionsIndexProps extends SharedData {
   sessions: GroupSessionCard[];
   currency: string;
}

interface GroupSessionShowProps extends SharedData {
   session: GroupSessionDetail;
   currency: string;
}

interface TutorGroupSessionRow extends GroupSessionCard {
   students: { uuid: string; name: string; email: string; status: string }[];
   editable: boolean;
   cancellable: boolean;
}

interface TutorGroupSessionsProps extends SharedData {
   sessions: TutorGroupSessionRow[];
   subjects: { id: number; name: string }[];
   hasProfile: boolean;
   currency: string;
}

interface AdminRefundRow {
   uuid: string;
   student: string;
   student_email: string;
   tutor: string;
   amount: number;
   currency: string;
   transaction_id: string | null;
   cancel_reason: string | null;
   cancelled_at: string | null;
}

interface AdminGroupSessionsProps extends SharedData {
   sessions: (GroupSessionCard & { cancellable: boolean })[];
   refunds: AdminRefundRow[];
   tutors: { id: number; name: string }[];
   currency: string;
}
