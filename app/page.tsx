import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Download, Briefcase } from "lucide-react";
import { profile, projects, experience, skills } from "@/lib/data";
import SectionTitle from "@/components/SectionTitle";
import GitHubActivity from "@/components/GitHubActivity";

function LinkedinIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_75%)]" />
        <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-24 md:pt-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            {profile.availability}
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-7xl">
            Hi, I&apos;m {profile.name.split(" ")[0]}.
            <br />
            <span className="text-gradient">{profile.title}.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400 md:text-xl">{profile.tagline}</p>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={16} /> {profile.location}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/#work" className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
              View case studies <ArrowRight size={18} />
            </Link>
            <a href={profile.cv} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5">
              <Download size={18} /> Download CV
            </a>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="card rounded-2xl p-5">
                <div className="text-3xl font-bold text-white">{s.value}</div>
                <div className="mt-1 text-sm text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <SectionTitle eyebrow="About" title="AI agents on a full stack foundation" />
        <div className="grid gap-10 md:grid-cols-5">
          <div className="space-y-5 text-lg leading-relaxed md:col-span-3">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="card glow rounded-2xl p-6 md:col-span-2">
            <h3 className="mb-4 font-semibold text-white">What I focus on</h3>
            <ul className="space-y-3 text-slate-400">
              {["Multi-tenant SaaS architecture", "Clean, layered Django REST backends", "Typed React and Next.js frontends", "Real-time and background processing", "Secure auth: RBAC, JWT, SSO", "Practical AI features in real products"].map((i) => (
                <li key={i} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 border-y border-white/5 bg-white/[0.015]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionTitle eyebrow="Case Studies" title="Selected work" subtitle="Each case study covers the problem, my role, what I built, the architecture and the challenges along the way." />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Link key={p.slug} href={`/projects/${p.slug}/`} className={`card group relative overflow-hidden rounded-2xl p-7 transition ${i === 0 ? "md:col-span-2" : ""}`}>
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent}`} />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{p.category}</p>
                    <h3 className="mt-2 text-2xl font-bold text-white">{p.name}</h3>
                  </div>
                  <ArrowUpRight className="shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" size={22} />
                </div>
                <p className="mt-3 text-slate-400">{p.short}</p>
                <p className="mt-4 flex items-center gap-2 text-sm text-slate-500"><Briefcase size={15} /> {p.role}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{t}</span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300">Read case study <ArrowRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <SectionTitle eyebrow="Experience" title="Where I've worked" />
        <div className="relative space-y-10 border-l border-white/10 pl-8">
          {experience.map((e) => (
            <div key={e.company} className="relative">
              <span className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan-400 bg-[#070b16]" />
              <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                <h3 className="text-xl font-semibold text-white">{e.role} <span className="text-slate-400">· {e.company}</span></h3>
                <span className="text-sm text-slate-500">{e.period}</span>
              </div>
              <p className="text-sm text-slate-500">{e.place}</p>
              <ul className="mt-4 space-y-2">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-slate-400"><span className="mt-2.5 h-1 w-3 shrink-0 rounded bg-cyan-400/70" />{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <GitHubActivity />

      <section id="skills" className="scroll-mt-20 border-y border-white/5 bg-white/[0.015]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionTitle eyebrow="Skills" title="Tools I use every day" />
          <div className="grid gap-5 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group} className="card rounded-2xl p-6">
                <h3 className="mb-4 font-semibold text-white">{g.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-md bg-white/5 px-2.5 py-1 text-sm text-slate-300">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="card mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm text-slate-500">Certification</p>
              <p className="text-lg font-semibold text-white">AWS Certified Cloud Practitioner</p>
            </div>
            <span className="rounded-full border border-amber-400/40 px-4 py-1.5 text-sm font-semibold text-amber-300">Amazon Web Services</span>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="card glow relative overflow-hidden rounded-3xl p-10 text-center md:p-16">
          <div className="absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
          <h2 className="relative text-3xl font-bold text-white md:text-5xl">Let&apos;s build something together</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-slate-400">I&apos;m open to AI engineering, software engineering and full stack roles: on-site, hybrid or remote. The quickest way to reach me is email or LinkedIn.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"><Mail size={18} /> {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"><LinkedinIcon /> LinkedIn</a>
          </div>
        </div>
      </section>
    </main>
  );
}
