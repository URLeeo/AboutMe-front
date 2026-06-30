"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, BriefcaseBusiness, GraduationCap, Home, IdCard, LayoutTemplate, Link2, Settings, Shield, UserRound } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { cn } from "@/lib/utils";

const groups = [
  {
    label: "Workspace",
    items: [
      { href: "/dashboard", label: "Overview", icon: Home },
      { href: "/dashboard/profile", label: "Profile", icon: UserRound },
      { href: "/dashboard/preview", label: "CV preview", icon: IdCard }
    ]
  },
  {
    label: "CV content",
    items: [
      { href: "/dashboard/educations", label: "Education", icon: GraduationCap },
      { href: "/dashboard/experiences", label: "Experience", icon: BriefcaseBusiness },
      { href: "/dashboard/certificates", label: "Certificates", icon: Award },
      { href: "/dashboard/social-medias", label: "Social links", icon: Link2 }
    ]
  },
  {
    label: "System",
    items: [
      { href: "/dashboard/templates", label: "Templates", icon: LayoutTemplate },
      { href: "/dashboard/settings", label: "Settings", icon: Settings },
      { href: "/dashboard/admin", label: "Admin", icon: Shield }
    ]
  }
];

export function DashboardSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white/95 px-4 py-5 shadow-2xl shadow-slate-950/10 backdrop-blur transition lg:static lg:block lg:translate-x-0 lg:shadow-none",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <Link href="/dashboard" className="mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3" onClick={onClose}>
          <BrandMark />
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">Live</span>
        </Link>
        <nav className="space-y-6">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">{group.label}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950",
                        active && "bg-slate-950 text-white shadow-sm hover:bg-slate-950 hover:text-white"
                      )}
                    >
                      <Icon className={cn("h-4 w-4 text-slate-400 transition group-hover:text-slate-700", active && "text-cyan-300 group-hover:text-cyan-300")} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm font-semibold text-slate-950">CV readiness</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">Keep every section complete before sharing your public portfolio link.</p>
        </div>
      </aside>
      {open ? <button className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" aria-label="Close menu" onClick={onClose} /> : null}
    </>
  );
}
