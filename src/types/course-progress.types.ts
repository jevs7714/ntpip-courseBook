// Course Progress Types

export interface CourseProgress {
  progress_id: string;
  enrollment_id: string;
  user_id: string;
  course_id: number;
  course_title: string;
  progress_percentage: number;
  status: 'not-started' | 'in-progress' | 'completed';
  time_spent: number; // in minutes
  started_at: Date | string | null;
  completed_at: Date | string | null;
  last_accessed: Date | string;
}

export interface CreateCourseProgressData {
  enrollment_id: string;
  user_id: string;
  course_id: number;
  course_title: string;
  progress_percentage?: number;
  status?: 'not-started' | 'in-progress' | 'completed';
  time_spent?: number;
}

export interface UpdateCourseProgressData {
  progress_percentage?: number;
  status?: 'not-started' | 'in-progress' | 'completed';
  time_spent?: number;
  started_at?: Date | string;
  completed_at?: Date | string;
  last_accessed?: Date | string;
}

export interface CourseProgressResponse {
  success: boolean;
  message: string;
  data: CourseProgress | null;
}

export interface CourseProgressListResponse {
  success: boolean;
  message: string;
  data: CourseProgress[];
}

export interface InitializeCoursesData {
  enrollment_id: string;
  user_id: string;
}

