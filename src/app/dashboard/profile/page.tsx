"use client";

import toast from "react-hot-toast";
import { CVPreview } from "@/components/cv/CVPreview";
import { UserProfileForm } from "@/components/forms/UserProfileForm";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Spinner } from "@/components/ui/Spinner";
import { userProfilesApi } from "@/lib/api/userProfiles.api";
import { getProfileId } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import type { UserProfileCreate, UserProfileUpdate } from "@/types/userProfile.types";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const data = useDashboardData();
  if (data.loading) return <div className="flex h-64 items-center justify-center"><Spinner /></div>;
  return (
    <section className="space-y-5">
      <PageHeader eyebrow="Profile editor" title="Shape your public identity" description="This profile anchors every education, experience, certificate, and social record in the backend." />
      <div className="grid gap-5 xl:grid-cols-[1fr_0.85fr]">
        <Card>
          <UserProfileForm
            initial={data.profile ?? undefined}
            userId={user?.id ?? ""}
            templates={data.templates}
            onSubmit={async (values) => {
              const profileId = getProfileId(data.profile);
              if (profileId) await userProfilesApi.update(profileId, { ...values, id: profileId } as UserProfileUpdate);
              else await userProfilesApi.create(values as UserProfileCreate);
              toast.success("Profile saved");
              await data.reload();
            }}
          />
        </Card>
        <div className="space-y-4">
          <Card>
            <p className="text-sm font-semibold text-slate-950">Live profile preview</p>
            <p className="mt-1 text-sm text-slate-500">Save changes to refresh the API-backed preview.</p>
          </Card>
          <CVPreview profile={data.profile} socials={data.socials} educations={data.educations.slice(0, 1)} experiences={data.experiences.slice(0, 1)} certificates={data.certificates.slice(0, 2)} name={`${user?.name ?? ""} ${user?.surname ?? ""}`.trim() || "Your name"} email={user?.email} variant="compact" />
        </div>
      </div>
    </section>
  );
}
