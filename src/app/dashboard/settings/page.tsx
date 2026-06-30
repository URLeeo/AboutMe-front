"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth.store";

export default function SettingsPage() {
  const { user, logout } = useAuthStore();
  return (
    <section className="space-y-5">
      <div><h1 className="text-[28px] font-semibold tracking-[-0.03em] text-slate-950">Settings</h1><p className="mt-1 text-sm text-slate-600">Review the account identity attached to your session.</p></div>
      <Card className="space-y-4">
        <div><p className="text-sm text-slate-500">Name</p><p className="font-semibold">{user?.name} {user?.surname}</p></div>
        <div><p className="text-sm text-slate-500">Email</p><p className="font-semibold">{user?.email}</p></div>
        <div><p className="text-sm text-slate-500">User ID</p><p className="break-all font-mono text-sm">{user?.id}</p></div>
        <div className="flex flex-wrap gap-2">{user?.roles.map((role) => <Badge key={role}>{role}</Badge>)}</div>
        <Button variant="danger" onClick={logout}>Logout</Button>
      </Card>
    </section>
  );
}
