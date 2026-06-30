import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({ label, error, helperText, className, id, ...props }: InputProps) {
  return (
    <label className="block space-y-1.5" htmlFor={id}>
      {label ? <span className="text-sm font-medium text-slate-700">{label}</span> : null}
      <input
        id={id}
        className={cn(
          "h-11 w-full rounded-none border-0 border-b border-slate-300 bg-transparent px-0 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-950 focus:ring-0",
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
