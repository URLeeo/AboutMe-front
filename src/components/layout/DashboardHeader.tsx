"use client";

import { Bell, LogOut, Menu, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth.store";

export function DashboardHeader({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-4 border-b border-slate-700/40 bg-slate-950/88 px-4 py-3 text-white shadow-lg shadow-slate-950/10 backdrop-blur-xl lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button className="rounded-md p-2 text-slate-200 hover:bg-white/10 lg:hidden" onClick={onMenu} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-white/8 px-3 py-2 text-slate-300 md:flex md:w-80">
          <Search className="h-4 w-4" />
          <span className="text-sm">Search sections, templates, records...</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/8 text-slate-300 shadow-sm hover:text-white sm:flex" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </button>
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-white">{user?.name ?? "User"}</p>
          <p className="text-xs text-slate-300">{user?.email}</p>
        </div>
        <Button
          variant="secondary"
          icon={<LogOut className="h-4 w-4" />}
          onClick={() => {
            logout();
            router.replace("/login");
          }}
        >
          Logout
        </Button>
      </div>
    </header>
  );
}
