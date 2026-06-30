"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/Spinner";
import { useAuthStore } from "@/store/auth.store";

export function GuestRoute({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, hydrated } = useAuthStore();

  useEffect(() => {
    if (hydrated && user) router.replace("/dashboard");
  }, [hydrated, router, user]);

  if (!hydrated || user) {
    return <div className="flex min-h-screen items-center justify-center"><Spinner /></div>;
  }

  return children;
}
