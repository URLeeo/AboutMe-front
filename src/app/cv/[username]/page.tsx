import { CVPreview } from "@/components/cv/CVPreview";
import { BrandMark } from "@/components/brand/BrandMark";
import { Button } from "@/components/ui/Button";
import { loadPortfolioData } from "@/lib/api/portfolio";
import Link from "next/link";

export default async function PublicCvPage({ params }: { params: { username: string } }) {
  const data = await loadPortfolioData(decodeURIComponent(params.username));
  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <BrandMark />
          <Link href="/register"><Button variant="secondary">Create yours</Button></Link>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 border-l border-slate-300 pl-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Public portfolio</p>
          <h1 className="mt-2 text-[32px] font-semibold tracking-[-0.03em] text-slate-950">Professional CV profile</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">A public-facing CV generated from structured profile, experience, education, certificate, and social link data.</p>
        </div>
        <CVPreview profile={data.profile} educations={data.educations} experiences={data.experiences} certificates={data.certificates} socials={data.socials} name={decodeURIComponent(params.username)} />
      </section>
    </main>
  );
}
