import { createCrudApi } from "@/lib/api/crud";
import type { Template, TemplateCreate, TemplateUpdate } from "@/types/template.types";

export const templatesApi = createCrudApi<Template, TemplateCreate, TemplateUpdate>("/api/Templates");
