"use client";

import { CrudManager } from "@/components/dashboard/CrudManager";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import { CertificateForm } from "@/components/forms/CertificateForm";
import { certificatesApi } from "@/lib/api/certificates.api";
import { formatDate } from "@/lib/utils";
import type { Certificate, CertificateCreate, CertificateUpdate } from "@/types/certificate.types";

export default function CertificatesPage() {
  const { profileId } = useDashboardData();
  return <CrudManager<Certificate, CertificateCreate, CertificateUpdate> title="Certificates" description="Credential records stay compact: title, issuer, date, and verification link." createLabel="Add certificate" api={certificatesApi} disabledReason={!profileId ? "Create your profile before adding certificates." : undefined} columns={[{ header: "Title", cell: (i) => i.title }, { header: "Issuer", cell: (i) => i.issuer }, { header: "Issued", cell: (i) => formatDate(i.issueDate) }, { header: "URL", cell: (i) => <a className="text-slate-950 underline" href={i.certificateUrl}>{i.certificateUrl}</a> }]} renderCard={(item) => <div className="grid gap-2 sm:grid-cols-[1fr_180px_160px] sm:items-start"><div><h3 className="font-semibold text-slate-950">{item.title}</h3><a className="mt-1 inline-block text-sm text-slate-500 underline-offset-4 hover:text-slate-950 hover:underline" href={item.certificateUrl}>Credential link</a></div><p className="text-sm text-slate-600">{item.issuer}</p><p className="text-sm text-slate-500">{formatDate(item.issueDate)}</p></div>} renderForm={({ item, onSubmit }) => <CertificateForm initial={item} profileId={profileId} onSubmit={async (values) => onSubmit(item ? { ...values, id: item.id } : values)} />} />;
}
