// Coursebook Constants and Metadata

export interface CoursebookMetadata {
  id: number;
  title: string;
  version: string;
  year: number;
  description: string;
  totalCourses: number;
}

// Define all coursebooks in the system
export const COURSEBOOKS: Record<string, CoursebookMetadata> = {
  NTPIP_2025: {
    id: 1,
    title: 'Non-Teaching Personnel Induction Program',
    version: '4.0',
    year: 2025,
    description: 'Professional development coursebook for DepEd non-teaching personnel',
    totalCourses: 4,
  },
};

// Default/Current coursebook
export const CURRENT_COURSEBOOK = COURSEBOOKS.NTPIP_2025;

// Helper function to get coursebook by ID
export const getCoursebookById = (id: number): CoursebookMetadata | undefined => {
  return Object.values(COURSEBOOKS).find(cb => cb.id === id);
};

// Export coursebook ID for easy access
export const COURSEBOOK_IDS = {
  NTPIP_2025: 1,
} as const;

