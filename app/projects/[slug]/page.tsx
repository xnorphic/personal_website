import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { PROJECTS, SITE } from "@/lib/content";
import { PROJECT_DETAILS } from "@/lib/project-details";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title}: Project by Aditya Sinha`;
  return {
    title: { absolute: title },
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      title,
      description: project.description,
      url: `/projects/${slug}`,
      images: [SITE.ogImage],
    },
    twitter: { card: "summary_large_image", title, images: [SITE.ogImage] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  const detail = PROJECT_DETAILS[slug];
  if (!project || !detail) notFound();
  const url = `${SITE.url}/projects/${slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${url}#project`,
      url,
      name: project.title,
      description: project.description,
      keywords: project.tags.join(", "),
      creator: { "@type": "Person", "@id": `${SITE.url}/#person`, name: SITE.name, url: SITE.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", item: SITE.url },
        { name: "Projects", item: `${SITE.url}/projects` },
        { name: project.title, item: url },
      ].map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })),
    },
  ];

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/projects" className="inline-block py-1 text-muted hover:text-ink mb-6">
          All projects
        </Link>
        <h1 className="text-4xl font-bold mb-3">{project.title}</h1>
        <p className="text-muted mb-6">
          Aditya Sinha · {detail.role}, {detail.company} · {detail.period}
        </p>
        <p className="text-lg mb-8">{project.description}</p>

        <h2 className="text-2xl font-semibold mb-2">Problem</h2>
        <p className="text-muted mb-8">{detail.problem}</p>

        <h2 className="text-2xl font-semibold mb-2">Approach</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted mb-8">
          {detail.approach.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>

        <h2 className="text-2xl font-semibold mb-2">Outcome</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted mb-8">
          {detail.outcomes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((t) => (
            <li key={t} className="text-xs rounded-full bg-soft px-2.5 py-1 font-medium text-muted">
              {t}
            </li>
          ))}
        </ul>

        {detail.related && (
          <Link href={`/blog/${detail.related.slug}`} className="inline-block py-1 font-semibold text-link">
            Read: {detail.related.label}
          </Link>
        )}
      </article>
    </PageShell>
  );
}
