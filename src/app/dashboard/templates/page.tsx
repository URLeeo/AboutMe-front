"use client";

import toast from "react-hot-toast";
import { CVTemplateCard } from "@/components/cv/CVTemplateCard";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { Spinner } from "@/components/ui/Spinner";
import { userProfilesApi } from "@/lib/api/userProfiles.api";
import { getProfileId } from "@/lib/utils";
import type { Template } from "@/types/template.types";

export default function TemplatesPage() {
  const data = useDashboardData();
  if (data.loading) return <div className="flex h-64 items-center justify-center"><Spinner /></div>;
  if (!data.profile) return <EmptyState title="Templates" description="Create your profile before selecting a template." />;

  async function select(template: Template) {
    const id = getProfileId(data.profile);
    if (!id || !data.profile) return;
    await userProfilesApi.update(id, { id, userId: data.profile.userId, bio: data.profile.bio ?? "", profileImageUrl: data.profile.profileImageUrl ?? "", websiteUrl: data.profile.websiteUrl ?? "", phoneNumber: data.profile.phoneNumber ?? "", location: data.profile.location ?? "", templateId: template.id });
    toast.success("Template selected");
    await data.reload();
  }

  return (
    <section className="space-y-5">
      <PageHeader eyebrow="Presentation" title="Templates" description="Choose the visual treatment for your public CV. Backend templates are shown when available." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {["Minimal", "Modern", "Classic", "Professional"].map((item, index) => (
          <div key={item} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="aspect-[4/3] rounded-md bg-slate-950 p-4 text-white">
              <div className="h-4 w-2/3 rounded bg-cyan-300" />
              <div className="mt-4 space-y-2">{[0, 1, 2].map((line) => <div key={line} className="h-2 rounded bg-white/25" />)}</div>
            </div>
            <p className="mt-3 font-semibold text-slate-950">{item} template</p>
            <p className="text-sm text-slate-500">{index === 1 ? "Recommended for portfolio demos." : "Prepared for backend integration."}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.templates.map((template) => <button key={template.id} className="text-left" onClick={() => void select(template)}><CVTemplateCard template={template} selected={data.profile?.templateId === template.id} /></button>)}
      </div>
      {data.templates.length === 0 ? <EmptyState title="No templates found" description="Add templates from the admin/API side to enable selection." /> : null}
    </section>
  );
}
