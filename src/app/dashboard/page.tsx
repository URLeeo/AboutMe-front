"use client";

import Link from "next/link";
import { CheckCircle2, Circle, FileText } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Spinner } from "@/components/ui/Spinner";
import { useDashboardData } from "@/components/dashboard/useDashboardData";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth.store";

export default function DashboardPage() {
  const data = useDashboardData();
  const user = useAuthStore((state) => state.user);
  if (data.loading) return <div className="flex h-64 items-center justify-center"><Spinner /></div>;
  const checklist = [
    { label: "Profile completed", done: Boolean(data.profile), href: "/dashboard/profile" },
    { label: "Education added", done: data.educations.length > 0, href: "/dashboard/educations" },
    { label: "Experience added", done: data.experiences.length > 0, href: "/dashboard/experiences" },
    { label: "Certificate added", done: data.certificates.length > 0, href: "/dashboard/certificates" },
    { label: "Social links added", done: data.socials.length > 0, href: "/dashboard/social-medias" }
  ];
  const completion = Math.round((checklist.filter((item) => item.done).length / checklist.length) * 100);
  const stats = [
    { label: "Education", value: data.educations.length },
    { label: "Experience", value: data.experiences.length },
    { label: "Certificates", value: data.certificates.length },
    { label: "Social links", value: data.socials.length }
  ];
  const actions = [
    { label: "Edit profile", href: "/dashboard/profile", description: "Refine summary, contact details, and template." },
    { label: "Add experience", href: "/dashboard/experiences", description: "Keep the career timeline current." },
    { label: "Add certificate", href: "/dashboard/certificates", description: "Attach proof and credential URLs." },
    { label: "Preview CV", href: "/dashboard/preview", description: "Review the public-facing page." }
  ];
  return (
    <section className="space-y-7">
      <PageHeader
        eyebrow="Workspace"
        title={`Welcome back${user?.name ? `, ${user.name}` : ""}`}
        description="Track your CV readiness, update career records, and keep the public portfolio ready to share."
        actions={<Link href="/dashboard/preview"><Button icon={<FileText className="h-4 w-4" />}>Preview CV</Button></Link>}
      />
      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <Card className="overflow-hidden border-slate-950 bg-slate-950 p-0 text-white">
          <div className="grid gap-8 p-7 md:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold text-cyan-300">Profile completion</p>
              <h2 className="mt-2 text-3xl font-bold">{completion}% ready to share</h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">Complete the core CV sections before sending your public link to recruiters or clients.</p>
              <div className="mt-6"><ProgressBar value={completion} /></div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="mb-3 text-sm font-semibold">Readiness checklist</p>
              <div className="space-y-3">
                {checklist.map((item) => (
                  <Link key={item.label} href={item.href} className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm text-slate-200 hover:bg-white/5">
                    <span className="flex items-center gap-2">{item.done ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : <Circle className="h-4 w-4 text-slate-500" />}{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Card>
        <Card className="bg-zinc-50">
          <p className="text-sm font-semibold text-slate-950">Recent activity</p>
          <div className="mt-4 space-y-4">
            {["Profile data loaded from API", "CV preview available", "Public route configured"].map((item) => (
              <div key={item} className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-500" />
                <div><p className="text-sm font-medium text-slate-800">{item}</p><p className="text-xs text-slate-500">Workspace status</p></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-md border border-slate-200 bg-white md:grid-cols-4 md:divide-y-0">
        {stats.map((item) => (
          <div key={item.label} className="p-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-slate-400">{item.label}</p>
            <p className="mt-3 text-[32px] font-semibold tracking-tight text-slate-950">{item.value}</p>
          </div>
        ))}
      </div>
      <div>
        <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-slate-400">Quick actions</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {actions.map((action) => (
            <Link key={action.label} href={action.href}>
              <Card className="group grid gap-2 bg-white transition hover:bg-zinc-50">
                <span className="font-semibold text-slate-950 group-hover:underline">{action.label}</span>
                <span className="text-sm leading-6 text-slate-500">{action.description}</span>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
