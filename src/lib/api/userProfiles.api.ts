import { createCrudApi } from "@/lib/api/crud";
import type { UserProfile, UserProfileCreate, UserProfileUpdate } from "@/types/userProfile.types";

export const userProfilesApi = createCrudApi<UserProfile, UserProfileCreate, UserProfileUpdate>("/api/UserProfiles");
