import { Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Template } from "@/types/template.types";

export function CVTemplateCard({ template, selected }: { template: Template; selected?: boolean }) {
  return (
    <Card className="p-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-slate-100">
        {template.previewImageUrl ? <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${template.previewImageUrl})` }} aria-label={template.name} /> : null}
        {selected ? <span className="absolute right-2 top-2 rounded-full bg-brand-600 p-1 text-white"><Check className="h-4 w-4" /></span> : null}
      </div>
      <p className="mt-3 font-semibold text-slate-900">{template.name}</p>
      <p className="text-xs text-slate-500">{template.cssFileUrl}</p>
    </Card>
  );
}
