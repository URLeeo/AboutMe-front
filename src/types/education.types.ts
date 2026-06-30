export interface Education {
  id: string;
  schoolName: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate?: string | null;
  userProfileId: string;
}

export type EducationCreate = Omit<Education, "id">;
export type EducationUpdate = Education;
