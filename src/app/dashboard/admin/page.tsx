"use client";

import Link from "next/link";
import { Shield, UsersRound } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Card } from "@/components/ui/Card";

export default function AdminPage() {
  return (
    <ProtectedRoute requireAdmin>
      <section className="space-y-5">
        <div><h1 className="text-[28px] font-semibold tracking-[-0.03em] text-slate-950">Admin</h1><p className="mt-1 text-sm text-slate-600">Role management tools backed by `/api/Roles`.</p></div>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/dashboard/admin/roles"><Card className="transition hover:border-brand-200"><Shield className="mb-4 h-6 w-6 text-brand-600" /><h2 className="font-semibold">Role management</h2><p className="mt-1 text-sm text-slate-600">Create and remove role names.</p></Card></Link>
          <Link href="/dashboard/admin/user-roles"><Card className="transition hover:border-brand-200"><UsersRound className="mb-4 h-6 w-6 text-brand-600" /><h2 className="font-semibold">User role assignment</h2><p className="mt-1 text-sm text-slate-600">Assign or remove roles for users.</p></Card></Link>
        </div>
      </section>
    </ProtectedRoute>
  );
}
