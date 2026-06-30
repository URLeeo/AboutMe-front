"use client";

import { CrudManager } from "@/components/dashboard/CrudManager";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import { ExperienceForm } from "@/components/forms/ExperienceForm";
import { experiencesApi } from "@/lib/api/experiences.api";
import { formatDate } from "@/lib/utils";
import type { Experience, ExperienceCreate, ExperienceUpdate } from "@/types/experience.types";

export default function ExperiencesPage() {
  const { profileId } = useDashboardData();
  return <CrudManager<Experience, ExperienceCreate, ExperienceUpdate> title="Professional experience" description="Keep roles, companies, timelines, and concise work summaries ready for your CV." createLabel="Add experience" api={experiencesApi} disabledReason={!profileId ? "Create your profile before adding experience records." : undefined} columns={[{ header: "Company", cell: (i) => i.companyName }, { header: "Position", cell: (i) => i.position }, { header: "Dates", cell: (i) => `${formatDate(i.startDate)} to ${formatDate(i.endDate)}` }, { header: "Description", cell: (i) => i.description }]} renderCard={(item) => <div><div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between"><div><h3 className="text-lg font-semibold text-slate-950">{item.position}</h3><p className="text-sm font-medium text-slate-600">{item.companyName}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{formatDate(item.startDate)} - {formatDate(item.endDate)}</span></div>{item.description ? <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{item.description}</p> : null}</div>} renderForm={({ item, onSubmit }) => <ExperienceForm initial={item} profileId={profileId} onSubmit={async (values) => onSubmit(item ? { ...values, id: item.id } : values)} />} />;
}
