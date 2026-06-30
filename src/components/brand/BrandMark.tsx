import { cn } from "@/lib/utils";

export function BrandMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="h-16 w-16 overflow-hidden rounded-xl bg-slate-950 bg-cover bg-center shadow-sm ring-1 ring-white/10"
        style={{ backgroundImage: "url('/brand/aboutme-logo-v3.jpeg')" }}
        aria-label="AboutMe logo"
      />
      {!compact ? (
        <div className="leading-tight">
          <p className="text-sm font-bold text-slate-950">AboutMe</p>
          <p className="text-xs text-slate-500">Portfolio OS</p>
        </div>
      ) : null}
    </div>
  );
}
