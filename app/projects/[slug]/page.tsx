import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Briefcase, Calendar, Layers, Target, User, Wrench, Lightbulb, ChevronRight } from "lucide-react";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.name} Case Study | Usama Kaleem`, description: p.short } : {};
}

function Block({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-white">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        <div className={`absolute -top-32 left-1/2 h-80 w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r ${p.accent} opacity-10 blur-3xl`} />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-16">
          <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} /> All case studies</Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Case Study · {p.category}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white md:text-6xl">{p.name}</h1>
          <p className="mt-4 text-xl text-slate-400">{p.short}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: <User size={16} />, label: "Role", value: p.role },
              { icon: <Calendar size={16} />, label: "Timeline", value: p.period },
              { icon: <Briefcase size={16} />, label: "Type", value: p.category },
            ].map((m) => (
              <div key={m.label} className="card rounded-xl p-4">
                <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500">{m.icon}{m.label}</p>
                <p className="mt-1 font-medium text-white">{m.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 pb-24">
        <Block icon={<Target size={20} />} title="Overview">
          <p className="text-lg leading-relaxed">{p.overview}</p>
          <div className="card mt-6 rounded-2xl border-l-4 border-l-cyan-400 p-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-300">The problem</p>
            <p className="leading-relaxed text-slate-300">{p.problem}</p>
          </div>
        </Block>

        <Block icon={<User size={20} />} title="My role">
          <ul className="space-y-3">
            {p.responsibilities.map((r) => (
              <li key={r} className="flex gap-3"><ChevronRight size={20} className="mt-0.5 shrink-0 text-cyan-400" />{r}</li>
            ))}
          </ul>
        </Block>

        <Block icon={<Layers size={20} />} title="What I built">
          <div className="grid gap-4 sm:grid-cols-2">
            {p.features.map((f) => (
              <div key={f.title} className="card rounded-2xl p-5">
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block icon={<Wrench size={20} />} title="Architecture">
          <div className="card glow rounded-2xl p-6">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">{p.architecture.title}</p>
            <div className="flex flex-wrap items-center gap-2">
              {p.architecture.steps.map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-sm font-medium text-cyan-200">{s}</span>
                  {i < p.architecture.steps.length - 1 && <ArrowRight size={16} className="text-slate-600" />}
                </span>
              ))}
            </div>
            <ul className="mt-6 space-y-3 text-slate-400">
              {p.architecture.notes.map((n) => (
                <li key={n} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />{n}</li>
              ))}
            </ul>
          </div>
        </Block>

        <Block icon={<Lightbulb size={20} />} title="Challenges & how I solved them">
          <div className="space-y-4">
            {p.challenges.map((c) => (
              <div key={c.title} className="card rounded-2xl p-6">
                <h3 className="font-semibold text-white">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{c.text}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block icon={<Layers size={20} />} title="Tech stack">
          <div className="grid gap-4 sm:grid-cols-2">
            {p.stack.map((g) => (
              <div key={g.group} className="card rounded-2xl p-5">
                <p className="mb-3 text-sm font-semibold text-slate-500">{g.group}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-md bg-white/5 px-2.5 py-1 text-sm text-slate-300">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block icon={<Target size={20} />} title="Key takeaways">
          <ul className="space-y-3">
            {p.takeaways.map((t) => (
              <li key={t} className="flex gap-3"><ChevronRight size={20} className="mt-0.5 shrink-0 text-cyan-400" />{t}</li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-slate-500">Client names and internal details are anonymised. The source code is proprietary.</p>
        </Block>

        <Link href={`/projects/${next.slug}/`} className="card group mt-20 flex items-center justify-between rounded-2xl p-7 transition">
          <div>
            <p className="text-sm text-slate-500">Next case study</p>
            <p className="mt-1 text-2xl font-bold text-white">{next.name}</p>
            <p className="text-slate-400">{next.short}</p>
          </div>
          <ArrowRight className="shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-300" size={26} />
        </Link>
      </article>
    </main>
  );
}
