import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Usama Kaleem | Full Stack | AI Engineer",
  description:
    "Portfolio and case studies of Usama Kaleem, a Full Stack and AI Engineer building AI agents, LLM-powered automation and SaaS platforms with Python, Django, React and TypeScript.",
  openGraph: {
    title: "Usama Kaleem | Full Stack | AI Engineer",
    description: "Portfolio and case studies: multi-tenant SaaS, enterprise platforms and AI-powered features.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans text-slate-300 antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
