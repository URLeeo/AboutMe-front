"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { loadPortfolioData } from "@/lib/api/portfolio";
import { getProfileId } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import type { Certificate } from "@/types/certificate.types";
import type { Education } from "@/types/education.types";
import type { Experience } from "@/types/experience.types";
import type { SocialMedia } from "@/types/socialMedia.types";
import type { Template } from "@/types/template.types";
import type { UserProfile } from "@/types/userProfile.types";

export interface DashboardData {
  profile: UserProfile | null;
  profileId: string;
  educations: Education[];
  experiences: Experience[];
  certificates: Certificate[];
  socials: SocialMedia[];
  templates: Template[];
  loading: boolean;
  reload: () => Promise<void>;
}

export function useDashboardData(): DashboardData {
  const user = useAuthStore((state) => state.user);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Omit<DashboardData, "loading" | "reload" | "profileId">>({
    profile: null,
    educations: [],
    experiences: [],
    certificates: [],
    socials: [],
    templates: []
  });

  const reload = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const loaded = await loadPortfolioData(undefined, user.id);
      const profileId = getProfileId(loaded.profile);
      setData({
        profile: loaded.profile,
        educations: loaded.educations.filter((item) => !profileId || item.userProfileId === profileId),
        experiences: loaded.experiences.filter((item) => !profileId || item.userProfileId === profileId),
        certificates: loaded.certificates.filter((item) => !profileId || item.userProfileId === profileId),
        socials: loaded.socials.filter((item) => !profileId || item.userProfileId === profileId),
        templates: loaded.templates
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load dashboard data");
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { ...data, profileId: getProfileId(data.profile), loading, reload };
}
