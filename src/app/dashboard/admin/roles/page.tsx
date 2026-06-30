"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { rolesApi } from "@/lib/api/roles.api";

export default function RolesPage() {
  const [roles, setRoles] = useState<string[]>([]);
  const [roleName, setRoleName] = useState("");

  async function load() {
    try {
      const response = await rolesApi.list();
      setRoles(response.data ?? []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load roles");
    }
  }

  useEffect(() => { void load(); }, []);

  return (
    <ProtectedRoute requireAdmin>
      <section className="space-y-5">
        <div><h1 className="text-[28px] font-semibold tracking-[-0.03em] text-slate-950">Roles</h1><p className="mt-1 text-sm text-slate-600">Create and delete application roles.</p></div>
        <Card>
          <form className="flex max-w-lg gap-2" onSubmit={async (event) => { event.preventDefault(); await rolesApi.create(roleName); toast.success("Role created"); setRoleName(""); await load(); }}>
            <Input placeholder="Role name" value={roleName} onChange={(event) => setRoleName(event.target.value)} />
            <Button>Create</Button>
          </form>
        </Card>
        <Card className="space-y-2">
          {roles.map((role) => <div key={role} className="flex items-center justify-between rounded-md border border-slate-200 p-3"><span className="font-medium">{role}</span><Button variant="secondary" onClick={async () => { await rolesApi.remove(role); toast.success("Role deleted"); await load(); }}>Delete</Button></div>)}
        </Card>
      </section>
    </ProtectedRoute>
  );
}
