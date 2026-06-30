"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/Spinner";
import { useAuthStore } from "@/store/auth.store";

export function ProtectedRoute({ children, requireAdmin = false }: { children: ReactNode; requireAdmin?: boolean }) {
  const router = useRouter();
  const { user, hydrated } = useAuthStore();
  const isAdmin = user?.roles.some((role) => role.toLowerCase() === "admin") ?? false;

  useEffect(() => {
    if (!hydrated) return;
    if (!user) router.replace("/login");
    if (requireAdmin && !isAdmin) router.replace("/dashboard");
  }, [hydrated, isAdmin, requireAdmin, router, user]);

  if (!hydrated || !user || (requireAdmin && !isAdmin)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return children;
}
