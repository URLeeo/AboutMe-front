export interface UserProfile {
  ID?: string;
  id?: string;
  userId: string;
  bio?: string | null;
  profileImageUrl?: string | null;
  websiteUrl?: string | null;
  phoneNumber?: string | null;
  location?: string | null;
  templateId?: string | null;
}

export interface UserProfileCreate {
  userId: string;
  bio?: string;
  profileImageUrl?: string;
  websiteUrl?: string;
  phoneNumber?: string;
  location?: string;
  templateId?: string;
}

export interface UserProfileUpdate extends UserProfileCreate {
  id: string;
}
