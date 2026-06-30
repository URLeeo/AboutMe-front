import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

export function Table({ children }: { children: ReactNode }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">{children}</table>
      </div>
    </Card>
  );
}
