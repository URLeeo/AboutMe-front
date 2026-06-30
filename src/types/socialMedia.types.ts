export interface SocialMedia {
  id: string;
  platform?: string | null;
  url?: string | null;
  userProfileId: string;
}

export type SocialMediaCreate = Omit<SocialMedia, "id">;
export type SocialMediaUpdate = SocialMedia;
