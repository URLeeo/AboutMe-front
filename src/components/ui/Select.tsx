import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export function Select({ label, error, className, id, children, ...props }: SelectProps) {
  return (
    <label className="block space-y-1.5" htmlFor={id}>
      {label ? <span className="text-sm font-medium text-slate-700">{label}</span> : null}
      <select
        id={id}
        className={cn(
          "h-11 w-full rounded-none border-0 border-b border-slate-300 bg-transparent px-0 text-sm outline-none transition focus:border-slate-950 focus:ring-0",
          error && "border-rose-400 focus:border-rose-500",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <p className="text-xs font-medium text-rose-600">{error}</p> : null}
    </label>
  );
}
