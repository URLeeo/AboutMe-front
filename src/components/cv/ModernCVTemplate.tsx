import Image from "next/image";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import type { Certificate } from "@/types/certificate.types";
import type { Education } from "@/types/education.types";
import type { Experience } from "@/types/experience.types";
import type { SocialMedia } from "@/types/socialMedia.types";
import type { UserProfile } from "@/types/userProfile.types";

export interface CVTemplateProps {
  profile?: UserProfile | null;
  educations?: Education[];
  experiences?: Experience[];
  certificates?: Certificate[];
  socials?: SocialMedia[];
  name?: string;
  email?: string;
  compact?: boolean;
}

export function ModernCVTemplate({ profile, educations = [], experiences = [], certificates = [], socials = [], name = "Your name", email, compact = false }: CVTemplateProps) {
  return (
    <Card className="mx-auto w-full max-w-5xl overflow-hidden border-slate-300 p-0 shadow-[0_24px_80px_rgba(15,23,42,0.10)]">
      <div className="bg-slate-950 p-6 text-white md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            {profile?.profileImageUrl ? (
              <div aria-label={name} className="h-24 w-24 rounded-2xl bg-cover bg-center ring-4 ring-white/10" style={{ backgroundImage: `url(${profile.profileImageUrl})` }} />
            ) : (
              <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-slate-950 ring-4 ring-white/10">
                <Image src="/brand/aboutme-logo-v3.jpeg" alt="AboutMe logo" fill className="object-cover" />
              </div>
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Professional CV</p>
              <h1 className="mt-2 text-[36px] font-semibold tracking-[-0.04em] md:text-[48px]">{name}</h1>
              <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-300">
                {email ? <span className="flex items-center gap-1.5"><Mail className="h-4 w-4" />{email}</span> : null}
                {profile?.location ? <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{profile.location}</span> : null}
                {profile?.phoneNumber ? <span className="flex items-center gap-1.5"><Phone className="h-4 w-4" />{profile.phoneNumber}</span> : null}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
            {socials.map((item) => <Badge key={item.id} className="bg-white/10 text-white">{item.platform}</Badge>)}
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-8 text-slate-300">{profile?.bio ?? "Write a concise professional summary in the profile editor to introduce your work, focus, and strengths."}</p>
      </div>
      <div className="grid gap-10 p-7 md:grid-cols-[1.15fr_0.85fr] md:p-10">
        <section>
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-5">
            {experiences.length ? experiences.map((item) => <TimelineItem key={item.id} title={item.position} subtitle={item.companyName} dates={`${formatDate(item.startDate)} - ${formatDate(item.endDate)}`} body={item.description ?? undefined} />) : <Fallback>Add experience records to fill this section.</Fallback>}
          </div>
        </section>
        <div className="space-y-8">
          <section>
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-4">
              {educations.length ? educations.map((item) => <TimelineItem key={item.id} title={item.degree} subtitle={`${item.schoolName} - ${item.fieldOfStudy}`} dates={`${formatDate(item.startDate)} - ${formatDate(item.endDate)}`} />) : <Fallback>Add education records to fill this section.</Fallback>}
            </div>
          </section>
          {!compact ? (
            <section>
              <SectionTitle>Certificates</SectionTitle>
              <div className="space-y-3">
                {certificates.length ? certificates.map((item) => <a key={item.id} href={item.certificateUrl} className="block rounded-lg border border-slate-200 p-3 transition hover:border-brand-300"><p className="font-semibold text-slate-950">{item.title}</p><p className="text-sm text-slate-500">{item.issuer} - {formatDate(item.issueDate)}</p></a>) : <Fallback>Add certificates to show credentials.</Fallback>}
              </div>
            </section>
          ) : null}
          {profile?.websiteUrl ? <a href={profile.websiteUrl} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700"><ExternalLink className="h-4 w-4" /> Visit website</a> : null}
        </div>
      </div>
    </Card>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <h2 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.22em] text-slate-400">{children}</h2>;
}

function Fallback({ children }: { children: string }) {
  return <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">{children}</p>;
}

function TimelineItem({ title, subtitle, dates, body }: { title: string; subtitle: string; dates: string; body?: string }) {
  return (
    <article className="relative border-l border-slate-200 pl-5">
      <span className="absolute -left-1 top-2 h-2 w-2 rounded-full bg-slate-950 ring-4 ring-white" />
      <h3 className="font-semibold text-slate-950">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">{dates}</p>
      {body ? <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p> : null}
    </article>
  );
}
