import { createCrudApi } from "@/lib/api/crud";
import type { Experience, ExperienceCreate, ExperienceUpdate } from "@/types/experience.types";

export const experiencesApi = createCrudApi<Experience, ExperienceCreate, ExperienceUpdate>("/api/v1/Experiences");
