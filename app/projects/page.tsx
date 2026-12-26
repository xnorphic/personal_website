import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { PROJECTS, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects — AI, ML & Analytics Portfolio",
  description:
    "Production AI and analytics projects by Aditya Sinha: dynamic pricing (-35% discount dependency), ML inventory placement ($1.5M/month savings), LLM support agents (+14% NPS), incrementality testing, and executive dashboards.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "AI & Analytics Projects — Aditya Sinha",
    url: "/projects",
    images: [SITE.ogImage],
  },
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-2">Projects by Aditya Sinha</h1>
        <p className="text-muted mb-8">
          Applied AI, machine-learning, and analytics work that shipped to
          production and moved revenue.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <div
              key={p.slug}
              className="flex flex-col rounded-2xl border border-line p-6 bg-surface"
            >
              <h2 className="text-xl font-semibold mb-3">
                <Link href={`/projects/${p.slug}`} className="hover:text-link underline-offset-4 hover:underline">
                  {p.title}
                </Link>
              </h2>
              <p className="text-muted mb-4 flex-1">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs rounded-full bg-soft px-2.5 py-1 font-medium text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
