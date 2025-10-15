// Enrollment Types

export interface Enrollment {
  enrollment_id: string;
  user_id: string;
  coursebook_id: number;
  course_id: number;
  course_title: string;
  enrollment_date: Date | string;
  completion_date: Date | string | null;
  status: 'enrolled' | 'in_progress' | 'completed' | 'dropped';
  courseBook_progress_percentage: number;
  last_accessed: Date | string;
  time_spent: number; // in minutes
  due_date?: Date | string; // 1 month from enrollment
}

export interface CreateEnrollmentData {
  user_id: string;
  coursebook_id: number;
  course_id: number;
  course_title: string;
  enrollment_date?: Date | string;
  status?: 'enrolled' | 'in_progress' | 'completed' | 'dropped';
  courseBook_progress_percentage?: number;
  time_spent?: number;
  due_date?: Date | string;
}

export interface UpdateEnrollmentData {
  coursebook_id?: number;
  completion_date?: Date | string;
  status?: 'enrolled' | 'in_progress' | 'completed' | 'dropped';
  courseBook_progress_percentage?: number;
  last_accessed?: Date | string;
  time_spent?: number;
  due_date?: Date | string;
}

export interface EnrollmentResponse {
  success: boolean;
  message: string;
  data: Enrollment | null;
}

export interface EnrollmentsResponse {
  success: boolean;
  message: string;
  data: Enrollment[];
}

export interface UpdateProgressData {
  progressPercentage: number;
  timeSpent?: number;
}

