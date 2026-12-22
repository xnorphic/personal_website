import type { Metadata } from "next";
import { BLOG_POSTS, SITE, SKILLS } from "./content";

/** Keywords derived from LinkedIn profile — no invented terms. */
export const SEO_KEYWORDS = [
  "Aditya Sinha",
  "Airtel",
  "Customer Lifecycle Management",
  "CLM",
  "Growth Analytics",
  "Personalisation",
  "Revenue Operations",
  "Commercial Strategy",
  "GTM Strategy",
  "Pricing Strategy",
  "RevOps",
  "Applied AI",
  "Machine Learning",
  "Dynamic Pricing",
  "Data Analytics",
  "Goldman Sachs",
  "J.P. Morgan",
  "Careem",
  "Good Glamm Group",
  "MyGlamm",
  "D2C analytics",
  "NMIMS MBA",
  "Delhi Technological University",
  "New Delhi",
  "LinkedIn adityasinha26",
  "Product Management Case Study",
  "JTBD Framework",
  "RICE Prioritization",
  "KUKU TV",
  "Zomato product strategy",
  "Amazon bundle UX",
  "CampEdge",
  "User adoption strategy",
  "Retention and growth",
] as const;

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: SITE.name,
    url: SITE.url,
    image: `${SITE.url}${SITE.headshot}`,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    sameAs: [SITE.linkedin, SITE.github],
    hasOccupation: {
      "@type": "Occupation",
      name: SITE.jobTitle,
    },
    knowsAbout: SKILLS.flatMap((g) => g.skills),
    worksFor: {
      "@type": "Organization",
      name: SITE.employer,
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "SVKM's Narsee Monjee Institute of Management Studies (NMIMS)",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Delhi Technological University (Delhi College of Engineering)",
      },
    ],
    award: "National Talent Search Examination (NTSE)",
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE.url}/#person` },
  };
}

export function buildProfilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE.url}/#profile`,
    url: SITE.url,
    name: `${SITE.name} — Professional Profile`,
    description: SITE.description,
    mainEntity: { "@id": `${SITE.url}/#person` },
    inLanguage: "en-IN",
  };
}

export function buildHomeMetadata(): Metadata {
  return {
    title: SITE.title,
    description: SITE.description,
    keywords: [...SEO_KEYWORDS],
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    category: "technology",
    alternates: {
      canonical: "/",
      languages: { "en-IN": "/" },
    },
    openGraph: {
      type: "profile",
      url: SITE.url,
      title: SITE.title,
      description: SITE.description,
      siteName: SITE.name,
      locale: "en_IN",
      images: [
        {
          url: SITE.ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${SITE.jobTitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE.title,
      description: SITE.description,
      images: [SITE.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "linkedin:owner": SITE.linkedin,
    },
  };
}

export function blogIndexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE.url}/blog#blog`,
    url: `${SITE.url}/blog`,
    name: `${SITE.name} — Writing on AI, Analytics & Product Case Studies`,
    description:
      "Articles by Aditya Sinha on AI, machine learning, pricing, commercial analytics, and academic product management case studies.",
    author: { "@id": `${SITE.url}/#person` },
    blogPost: BLOG_POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE.url}/blog/${p.slug}`,
      datePublished: p.date,
      keywords: p.tags.join(", "),
      ...(p.section === "academic"
        ? { articleSection: "Academic Projects", about: p.subcategory }
        : {}),
    })),
  };
}

export function articleBreadcrumbJsonLd(post: {
  title: string;
  slug: string;
  section?: string;
}) {
  const items = [
    { name: "Home", url: SITE.url },
    { name: "Blog", url: `${SITE.url}/blog` },
  ];
  if (post.section === "academic") {
    items.push({
      name: "Academic Projects",
      url: `${SITE.url}/blog#academic-projects`,
    });
  }
  items.push({ name: post.title, url: `${SITE.url}/blog/${post.slug}` });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
