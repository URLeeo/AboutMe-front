export interface Experience {
  id: string;
  companyName: string;
  position: string;
  startDate: string;
  endDate?: string | null;
  description?: string | null;
  userProfileId: string;
}

export type ExperienceCreate = Omit<Experience, "id">;
export type ExperienceUpdate = Experience;
