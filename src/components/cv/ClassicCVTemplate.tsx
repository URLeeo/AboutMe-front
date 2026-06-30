import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import type { CVTemplateProps } from "@/components/cv/ModernCVTemplate";

export function ClassicCVTemplate({ profile, educations = [], experiences = [], certificates = [], socials = [], name = "Your name", email }: CVTemplateProps) {
  return (
    <Card className="mx-auto w-full max-w-5xl p-8 shadow-soft">
      <header className="border-b-2 border-slate-900 pb-6">
        <h1 className="text-4xl font-bold tracking-tight text-slate-950">{name}</h1>
        <p className="mt-2 text-sm text-slate-600">{[email, profile?.phoneNumber, profile?.location, profile?.websiteUrl].filter(Boolean).join(" | ")}</p>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-700">{profile?.bio ?? "Add your profile bio to create a polished opening summary."}</p>
      </header>
      <div className="mt-8 grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
        <aside className="space-y-7">
          <section>
            <ClassicTitle>Education</ClassicTitle>
            <div className="space-y-4">
              {educations.map((item) => <div key={item.id}><p className="font-semibold">{item.degree}</p><p className="text-sm text-slate-600">{item.schoolName}</p><p className="text-xs text-slate-500">{formatDate(item.startDate)} - {formatDate(item.endDate)}</p></div>)}
            </div>
          </section>
          <section>
            <ClassicTitle>Links</ClassicTitle>
            <div className="flex flex-wrap gap-2">{socials.map((item) => <Badge key={item.id} className="bg-slate-100 text-slate-700">{item.platform}</Badge>)}</div>
          </section>
        </aside>
        <main className="space-y-8">
          <section>
            <ClassicTitle>Experience</ClassicTitle>
            <div className="space-y-5">
              {experiences.map((item) => <article key={item.id}><div className="flex flex-col justify-between gap-1 sm:flex-row"><h3 className="font-semibold text-slate-950">{item.position}</h3><span className="text-xs font-medium uppercase tracking-wide text-slate-500">{formatDate(item.startDate)} - {formatDate(item.endDate)}</span></div><p className="text-sm text-slate-600">{item.companyName}</p><p className="mt-2 text-sm leading-6 text-slate-700">{item.description}</p></article>)}
            </div>
          </section>
          <section>
            <ClassicTitle>Certificates</ClassicTitle>
            <div className="grid gap-3 sm:grid-cols-2">{certificates.map((item) => <a key={item.id} href={item.certificateUrl} className="rounded-md border border-slate-200 p-3"><p className="font-semibold">{item.title}</p><p className="text-sm text-slate-500">{item.issuer}</p></a>)}</div>
          </section>
        </main>
      </div>
    </Card>
  );
}

function ClassicTitle({ children }: { children: string }) {
  return <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-slate-950">{children}</h2>;
}
