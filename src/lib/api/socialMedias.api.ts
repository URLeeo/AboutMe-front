import { createCrudApi } from "@/lib/api/crud";
import type { SocialMedia, SocialMediaCreate, SocialMediaUpdate } from "@/types/socialMedia.types";

export const socialMediasApi = createCrudApi<SocialMedia, SocialMediaCreate, SocialMediaUpdate>("/api/SocialMedias");
