"use client";

import { CrudManager } from "@/components/dashboard/CrudManager";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import { SocialMediaForm } from "@/components/forms/SocialMediaForm";
import { socialMediasApi } from "@/lib/api/socialMedias.api";
import type { SocialMedia, SocialMediaCreate, SocialMediaUpdate } from "@/types/socialMedia.types";

export default function SocialMediasPage() {
  const { profileId } = useDashboardData();
  return <CrudManager<SocialMedia, SocialMediaCreate, SocialMediaUpdate> title="Social links" description="Keep public destinations short and scannable; these should read like contact chips, not content cards." createLabel="Add link" api={socialMediasApi} disabledReason={!profileId ? "Create your profile before adding social links." : undefined} columns={[{ header: "Platform", cell: (i) => i.platform }, { header: "URL", cell: (i) => <a className="text-slate-950 underline" href={i.url ?? "#"}>{i.url}</a> }]} renderCard={(item) => <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4"><p className="min-w-32 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{item.platform}</p><a className="break-all text-sm text-slate-950 underline-offset-4 hover:underline" href={item.url ?? "#"}>{item.url}</a></div>} renderForm={({ item, onSubmit }) => <SocialMediaForm initial={item} profileId={profileId} onSubmit={async (values) => onSubmit(item ? { ...values, id: item.id } : values)} />} />;
}
