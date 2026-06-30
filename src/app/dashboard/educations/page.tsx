"use client";

import { CrudManager } from "@/components/dashboard/CrudManager";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import { EducationForm } from "@/components/forms/EducationForm";
import { educationsApi } from "@/lib/api/educations.api";
import { formatDate } from "@/lib/utils";
import type { Education, EducationCreate, EducationUpdate } from "@/types/education.types";

export default function EducationsPage() {
  const { profileId } = useDashboardData();
  return <CrudManager<Education, EducationCreate, EducationUpdate> title="Education timeline" description="Manage degrees, schools, and study periods in a clean chronological format." createLabel="Add education" api={educationsApi} disabledReason={!profileId ? "Create your profile before adding education records." : undefined} columns={[{ header: "School", cell: (i) => i.schoolName }, { header: "Degree", cell: (i) => i.degree }, { header: "Field", cell: (i) => i.fieldOfStudy }, { header: "Dates", cell: (i) => `${formatDate(i.startDate)} to ${formatDate(i.endDate)}` }]} renderCard={(item) => <div className="relative border-l border-slate-200 pl-5"><span className="absolute -left-1.5 top-1 h-3 w-3 rounded-full bg-brand-600 ring-4 ring-brand-50" /><h3 className="text-lg font-semibold text-slate-950">{item.schoolName}</h3><p className="mt-1 text-sm font-medium text-slate-700">{item.degree} - {item.fieldOfStudy}</p><p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-400">{formatDate(item.startDate)} to {formatDate(item.endDate)}</p></div>} renderForm={({ item, onSubmit }) => <EducationForm initial={item} profileId={profileId} onSubmit={async (values) => onSubmit(item ? { ...values, id: item.id } : values)} />} />;
}
