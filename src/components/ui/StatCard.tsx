import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export function StatCard({ label, value, description, icon, tone = "blue" }: { label: string; value: string | number; description?: string; icon?: ReactNode; tone?: "blue" | "cyan" | "emerald" | "slate" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    cyan: "bg-cyan-50 text-cyan-700 ring-cyan-100",
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    slate: "bg-slate-100 text-slate-700 ring-slate-200"
  };

  return (
    <Card className="relative overflow-hidden bg-slate-50/60 transition duration-200 hover:bg-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-[28px] font-semibold tracking-tight text-slate-950">{value}</p>
          {description ? <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p> : null}
        </div>
        {icon ? <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg ring-1", tones[tone])}>{icon}</div> : null}
      </div>
    </Card>
  );
}
