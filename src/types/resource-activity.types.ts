// Resource Activity Types

export interface ResourceActivity {
  activity_id: string;
  user_id: string;
  enrollment_id: string;
  course_id: number;
  answers: { [key: string]: string }; // field_0: "answer text", field_1: "answer text", etc.
  total_fields: number;
  filled_fields: number;
  progress_percentage: number;
  created_at: Date | string;
  last_updated: Date | string;
}

export interface CreateResourceActivityData {
  user_id: string;
  enrollment_id: string;
  course_id: number;
  answers?: any;
  total_fields?: number;
  filled_fields?: number;
  progress_percentage?: number;
}

export interface UpdateResourceActivityData {
  answers?: any;
  total_fields?: number;
  filled_fields?: number;
  progress_percentage?: number;
  last_updated?: Date | string;
}

export interface ResourceActivityResponse {
  success: boolean;
  message: string;
  data: ResourceActivity | null;
}

export interface ResourceActivityListResponse {
  success: boolean;
  message: string;
  data: ResourceActivity[];
}

export interface SaveResourceActivityData {
  user_id: string;
  enrollment_id: string;
  course_id: number;
  answers: any;
  total_fields: number;
  filled_fields: number;
  progress_percentage: number;
}

