// Quiz Result Types

export interface QuizResult {
  quiz_result_id: string;
  user_id: string;
  enrollment_id: string;
  course_id: number;
  course_title: string;
  answers: any; // Object with q1, q2, q3, etc.
  score: number; // Percentage (0-100)
  total_questions: number;
  correct_answers: number;
  attempt_number: number;
  passed: boolean; // score >= 80
  submitted_at: Date | string;
  created_at: Date | string;
}

export interface CreateQuizResultData {
  user_id: string;
  enrollment_id: string;
  course_id: number;
  course_title: string;
  answers: any;
  score: number;
  total_questions: number;
  correct_answers: number;
  attempt_number: number;
  passed: boolean;
  submitted_at?: Date | string;
}

export interface UpdateQuizResultData {
  answers?: any;
  score?: number;
  total_questions?: number;
  correct_answers?: number;
  attempt_number?: number;
  passed?: boolean;
  submitted_at?: Date | string;
}

export interface QuizResultResponse {
  success: boolean;
  message: string;
  data: QuizResult | null;
}

export interface QuizResultsResponse {
  success: boolean;
  message: string;
  data: QuizResult[];
}

