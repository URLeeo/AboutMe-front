import { createCrudApi } from "@/lib/api/crud";
import type { Education, EducationCreate, EducationUpdate } from "@/types/education.types";

export const educationsApi = createCrudApi<Education, EducationCreate, EducationUpdate>("/api/v1/Educations");
