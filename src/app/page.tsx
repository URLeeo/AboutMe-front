import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function LandingPage() {
  const features = [
    { title: "Profile system", description: "A focused editor for summary, contact details, public profile settings, and template choice." },
    { title: "Career timeline", description: "Education and experience are treated as timeline content, not database rows." },
    { title: "Proof and presence", description: "Certificates and social links stay compact, scannable, and ready for recruiters." }
  ];

  return (
    <main className="min-h-screen bg-white">
      <header
        className="sticky top-0 z-50 border-b border-white/10 shadow-lg shadow-slate-950/20"
        style={{ backgroundColor: "rgba(2, 6, 23, 0.94)", backdropFilter: "blur(18px)" }}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/">
            <BrandMark className="[&_p:first-of-type]:text-white [&_p:last-child]:text-cyan-200" />
          </Link>
          <div className="flex gap-2">
            <Link href="/login"><Button variant="secondary" className="border-white/15 bg-white/10 text-white hover:bg-white/15">Login</Button></Link>
            <Link href="/register"><Button className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">Register</Button></Link>
          </div>
        </nav>
      </header>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Portfolio workspace</p>
          <h1 className="max-w-3xl text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] text-slate-950 md:text-[64px]">A quieter way to build a public CV.</h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-8 text-slate-600">AboutMe turns structured profile data into a professional dashboard and a public portfolio page, without making your career look like an admin screen.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/register"><Button icon={<ArrowRight className="h-4 w-4" />}>Build Your CV</Button></Link>
            <Link href="/cv/demo"><Button variant="secondary">View Demo</Button></Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-cyan-100 blur-2xl" />
          <Card className="relative overflow-hidden border-slate-200 bg-slate-950 p-4 text-white shadow-soft">
            <div className="rounded-xl bg-white p-5 text-slate-950">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-600">Live CV preview</p>
                  <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">Name Surname</h2>
                  <p className="text-sm text-slate-500">Work type - Location</p>
                </div>
                <div className="h-16 w-16 rounded-xl bg-cover bg-center" style={{ backgroundImage: "url('/brand/aboutme-logo-v3.jpeg')" }} />
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-600">Description</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Experience synced", "Education timeline", "Certificates linked", "Public URL ready"].map((item) => (
                  <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <CheckCircle2 className="mb-2 h-4 w-4 text-emerald-600" />
                    <p className="text-sm font-semibold">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-zinc-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.7fr_1fr]">
          <div className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Workspace anatomy</p>
            <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-slate-950">The app is organized around how a CV is read.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">Profile first, career timeline next, proof and public sharing last. No fake modules, no decorative complexity.</p>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {features.map((feature, index) => (
              <div key={feature.title} className="grid gap-4 py-6 sm:grid-cols-[72px_1fr]">
                <span className="font-mono text-sm text-slate-400">0{index + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">{feature.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-[0.8fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">How it works</p>
          <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-slate-950">From backend records to a shareable page.</h2>
        </div>
        <div className="grid gap-0 border-l border-slate-200 pl-6">
          {["Create your profile", "Add CV details", "Choose a template", "Share public CV link"].map((item, index) => (
            <div key={item} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[31px] top-1 flex h-3 w-3 rounded-full bg-slate-950 ring-4 ring-white" />
              <div>
                <p className="text-base font-semibold text-slate-950">{index + 1}. {item}</p>
                <p className="mt-1 text-sm text-slate-500">The UI uses existing API records and keeps presentation separate from backend logic.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[0.85fr_1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">CV showcase</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">Public pages that do not feel like admin screens.</h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">Your shared CV gets its own portfolio-style layout with profile, about, experience, education, certificates, and contact links.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 text-slate-950 shadow-2xl">
            <div className="flex flex-col gap-5 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
              <div className="h-20 w-20 rounded-2xl bg-cover bg-center shadow-sm ring-1 ring-slate-200" style={{ backgroundImage: "url('/brand/aboutme-logo-v3.jpeg')" }} />
              <div><h3 className="text-[28px] font-semibold tracking-[-0.03em]">Name Surname</h3><p className="text-sm text-slate-500">Work type - Location</p></div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div><p className="text-xs font-bold uppercase text-slate-400">Experience</p><p className="mt-2 font-semibold">Role or work type</p><p className="text-sm text-slate-500">Start date - End date</p></div>
              <div><p className="text-xs font-bold uppercase text-slate-400">Education</p><p className="mt-2 font-semibold">Degree or education type</p><p className="text-sm text-slate-500">Field of study</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950">Ready to make your CV feel like a product?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">Register, connect your profile data, and preview a portfolio page that is ready to show in a demo.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/register"><Button>Build Your CV</Button></Link>
          <Link href="/login"><Button variant="secondary">Login</Button></Link>
        </div>
      </section>
    </main>
  );
}
