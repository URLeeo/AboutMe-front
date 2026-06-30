"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { CVPreview } from "@/components/cv/CVPreview";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { Spinner } from "@/components/ui/Spinner";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";

export default function PreviewPage() {
  const data = useDashboardData();
  const user = useAuthStore((state) => state.user);
  const [template, setTemplate] = useState<"modern" | "classic">("modern");
  if (data.loading) return <div className="flex h-64 items-center justify-center"><Spinner /></div>;
  if (!data.profile) return <EmptyState title="CV preview" description="Create your profile before previewing your CV." />;
  const publicPath = `/cv/${encodeURIComponent(user?.name || user?.email || "profile")}`;
  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Preview"
        title="Review the public CV experience"
        description="Switch templates, inspect the final presentation, and open the public-facing route."
        actions={<Link href={publicPath}><Button variant="secondary" icon={<ExternalLink className="h-4 w-4" />}>Open public CV</Button></Link>}
      />
      <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
        {(["modern", "classic"] as const).map((item) => (
          <button key={item} className={cn("rounded-md px-4 py-2 text-sm font-semibold capitalize text-slate-600 transition", template === item && "bg-slate-950 text-white")} onClick={() => setTemplate(item)}>
            {item}
          </button>
        ))}
      </div>
      <CVPreview template={template} profile={data.profile} educations={data.educations} experiences={data.experiences} certificates={data.certificates} socials={data.socials} name={`${user?.name ?? ""} ${user?.surname ?? ""}`.trim()} email={user?.email} />
    </section>
  );
}
