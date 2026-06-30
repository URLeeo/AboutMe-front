import { LoginForm } from "@/components/forms/LoginForm";
import { BrandMark } from "@/components/brand/BrandMark";
import { GuestRoute } from "@/components/layout/GuestRoute";
import { Card } from "@/components/ui/Card";

export default function LoginPage() {
  return (
    <GuestRoute>
      <main className="grid min-h-screen bg-slate-50 lg:grid-cols-[1fr_0.88fr]">
        <section className="hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <BrandMark className="[&_p]:text-white [&_p:last-child]:text-slate-400" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Portfolio workspace</p>
            <h1 className="mt-4 max-w-xl text-[48px] font-semibold leading-[1.04] tracking-[-0.04em]">Return to the workspace behind your public CV.</h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">Manage profile content, career timelines, certificates, and the page people actually see.</p>
          </div>
          <p className="text-sm text-slate-400">Built for professional demos, recruiters, and portfolio links.</p>
        </section>
        <section className="flex items-center justify-center px-4 py-10">
          <Card className="w-full max-w-md border-slate-300 p-7 shadow-none">
            <BrandMark className="mb-8 lg:hidden" />
            <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-slate-950">Welcome back</h1>
            <p className="mb-6 mt-2 text-sm text-slate-600">Continue managing your CV workspace.</p>
            <LoginForm />
          </Card>
        </section>
      </main>
    </GuestRoute>
  );
}
