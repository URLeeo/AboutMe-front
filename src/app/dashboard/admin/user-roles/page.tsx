"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { rolesApi } from "@/lib/api/roles.api";

export default function UserRolesPage() {
  const [userId, setUserId] = useState("");
  const [roleName, setRoleName] = useState("");
  return (
    <ProtectedRoute requireAdmin>
      <section className="space-y-5">
        <div><h1 className="text-[28px] font-semibold tracking-[-0.03em] text-slate-950">User role assignment</h1><p className="mt-1 text-sm text-slate-600">Assign or remove a role from a backend user ID.</p></div>
        <Card>
          <form className="grid gap-4 md:grid-cols-[1fr_1fr_auto_auto]" onSubmit={(event) => event.preventDefault()}>
            <Input label="User ID" value={userId} onChange={(event) => setUserId(event.target.value)} />
            <Input label="Role" value={roleName} onChange={(event) => setRoleName(event.target.value)} />
            <Button className="self-end" onClick={async () => { await rolesApi.addUser(userId, roleName); toast.success("Role assigned"); }}>Assign</Button>
            <Button className="self-end" variant="secondary" onClick={async () => { await rolesApi.removeUser(userId, roleName); toast.success("Role removed"); }}>Remove</Button>
          </form>
        </Card>
      </section>
    </ProtectedRoute>
  );
}
