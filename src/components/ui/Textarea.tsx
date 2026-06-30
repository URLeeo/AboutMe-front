import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Textarea({ label, error, helperText, className, id, ...props }: TextareaProps) {
  return (
    <label className="block space-y-1.5" htmlFor={id}>
      {label ? <span className="text-sm font-medium text-slate-700">{label}</span> : null}
      <textarea
        id={id}
        className={cn(
          "min-h-28 w-full rounded-sm border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-950 focus:bg-white focus:ring-0",
          error && "border-rose-400 focus:border-rose-500",
          className
        )}
        {...props}
      />
      {helperText && !error ? <p className="text-xs text-slate-500">{helperText}</p> : null}
      {error ? <p className="text-xs font-medium text-rose-600">{error}</p> : null}
    </label>
  );
}
