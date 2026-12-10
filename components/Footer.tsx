import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js and Tailwind CSS.</p>
        <p>Client names and internal details are anonymised. Code is proprietary to the respective employers.</p>
      </div>
    </footer>
  );
}
