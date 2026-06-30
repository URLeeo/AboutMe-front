import { certificatesApi } from "@/lib/api/certificates.api";
import { educationsApi } from "@/lib/api/educations.api";
import { experiencesApi } from "@/lib/api/experiences.api";
import { socialMediasApi } from "@/lib/api/socialMedias.api";
import { templatesApi } from "@/lib/api/templates.api";
import { userProfilesApi } from "@/lib/api/userProfiles.api";

export async function loadPortfolioData(profileSearch?: string, userId?: string) {
  const [profiles, educations, experiences, certificates, socials, templates] = await Promise.all([
    userId
      ? userProfilesApi.list({ pageNumber: 1, pageSize: 100, isPaginated: false })
      : profileSearch ? userProfilesApi.search(profileSearch) : userProfilesApi.list({ pageNumber: 1, pageSize: 50, isPaginated: true }),
    educationsApi.list({ pageNumber: 1, pageSize: 100, isPaginated: true }),
    experiencesApi.list({ pageNumber: 1, pageSize: 100, isPaginated: true }),
    certificatesApi.list({ pageNumber: 1, pageSize: 100, isPaginated: true }),
    socialMediasApi.list({ pageNumber: 1, pageSize: 100, isPaginated: true }),
    templatesApi.list({ pageNumber: 1, pageSize: 50, isPaginated: true })
  ]);
  const profile = userId ? profiles.data?.items?.find((item) => item.userId === userId) ?? null : profiles.data?.items?.[0] ?? null;
  return {
    profile,
    educations: educations.data?.items ?? [],
    experiences: experiences.data?.items ?? [],
    certificates: certificates.data?.items ?? [],
    socials: socials.data?.items ?? [],
    templates: templates.data?.items ?? []
  };
}
