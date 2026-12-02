interface ExamUpdateProps extends SharedData {
   tab?: string;
   exam: Exam;
   attempt: ExamAttempt | null;
   attempts: Pagination<ExamAttempt>;
   categories: ExamCategory[];
   instructors: Instructor[] | null;
   approvalStatus: ExamApprovalValidation;
}

interface ExamApprovalValidation {
   approve_able: boolean;
   counts: {
      questions_count: number;
      outcomes_count: number;
      requirements_count: number;
   };
   has_requirements: {
      thumbnail: boolean;
      min_questions: boolean;
      outcomes: boolean;
      requirements: boolean;
   };
   validation_messages: string[];
}

interface ExamsIndexProps extends SharedData {
   levels: string[];
   prices: string[];
   category?: ExamCategory;
   categoryChild?: ExamCategoryChild;
   exams: Pagination<Exam>;
   categories: ExamCategory[];
   wishlists?: ExamWishlist[];
}
