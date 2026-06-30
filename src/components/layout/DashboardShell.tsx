"use client";

import { useState, type ReactNode } from "react";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export function DashboardShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-slate-50">
        <DashboardSidebar open={open} onClose={() => setOpen(false)} />
        <div className="min-w-0 flex-1 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.10),transparent_28rem)]">
          <DashboardHeader onMenu={() => setOpen(true)} />
          <main className="mx-auto w-full max-w-7xl px-4 py-6 md:py-8 lg:px-8">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
