import Link from "next/link";
import PageShell from "@/components/PageShell";
import {
  EXPERIENCE,
  HERO_TAGS,
  PROJECTS,
  SITE,
  SKILLS,
  getAcademicPosts,
  getWritingPosts,
} from "@/lib/content";

const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const h2 = "text-3xl font-bold tracking-tight sm:text-5xl";
const tile = "rounded-3xl border border-line bg-surface p-6";
const moreLink = "inline-block py-1 font-semibold text-link underline-offset-4 hover:underline";

const monthYear = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short" });

export default function Home() {
  const featured = PROJECTS.filter((p) => p.metric);
  const others = PROJECTS.filter((p) => !p.metric);
  const posts = [...getWritingPosts()].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);

  return (
    <PageShell>
      {/* HERO */}
      <section id="home" className={`${wrap} grid items-center gap-10 pt-10 pb-14 sm:pt-16 lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <h1 className="text-6xl leading-[0.95] font-extrabold tracking-tighter sm:text-8xl">
            Aditya <span className="text-link">Sinha</span>
          </h1>
          <p className="mt-6 max-w-xl text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">
            Growth analytics and customer lifecycle management.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Leading CLM at Airtel. Previously Careem, Good Glamm Group, J.P. Morgan and Goldman Sachs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#experience" className="rounded-full bg-tang px-6 py-3 font-semibold text-night hover:brightness-95">
              View experience
            </a>
            <a href={SITE.cv} download className="rounded-full border-2 border-ink px-6 py-3 font-semibold hover:bg-soft">
              Download CV
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-cobalt p-4 sm:p-8 lg:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pixel-grad.svg"
            alt="Pixel-art graduate with a laptop, a computer chip and a rising bar chart"
            width={640}
            height={600}
            fetchPriority="high"
            className="mx-auto h-auto w-full max-w-sm lg:max-w-none"
          />
        </div>
      </section>

      {/* RESULTS */}
      <section aria-label="Selected results" className={`${wrap} grid gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-12`}>
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-tang p-7 text-night lg:col-span-5 lg:row-span-2">
          <p className="text-lg font-semibold">Monthly logistics savings</p>
          <p className="text-7xl font-extrabold tracking-tighter sm:text-8xl">$1.5M</p>
          <p className="font-medium">From ML inventory placement at Good Glamm Group.</p>
        </div>
        <div className="rounded-3xl bg-cobalt p-6 text-white lg:col-span-4">
          <p className="text-5xl font-extrabold tracking-tighter">+15%</p>
          <p className="mt-2 font-medium">YoY revenue growth at Good Glamm Group</p>
        </div>
        <div className={`${tile} lg:col-span-3`}>
          <p className="text-5xl font-extrabold tracking-tighter">60+</p>
          <p className="mt-2 font-medium text-muted">Dashboards built</p>
        </div>
        <div className="rounded-3xl bg-soft p-6 lg:col-span-4">
          <h2 className="font-semibold">Focus areas</h2>
          <p className="mt-2 leading-relaxed text-muted">{HERO_TAGS.join(", ")}.</p>
        </div>
        <div className="rounded-3xl bg-night p-6 text-white dark:border dark:border-line lg:col-span-3">
          <p className="text-5xl font-extrabold tracking-tighter text-tang">7+</p>
          <p className="mt-2 font-medium">Years of experience</p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className={`${wrap} scroll-mt-20 pb-20`}>
        <h2 className={h2}>Work experience</h2>
        <ol className="mt-8 space-y-3">
          {EXPERIENCE.map((job, i) => (
            <li
              key={job.id}
              className={`grid gap-3 rounded-3xl border p-6 md:grid-cols-[11rem_1fr] md:gap-8 ${
                i === 0 ? "border-cobalt bg-soft" : "border-line bg-surface"
              }`}
            >
              <div className="text-sm text-muted">
                <p className="font-semibold text-ink">{job.period}</p>
                <p>{job.location}</p>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{job.title}</h3>
                <p className="font-semibold text-link">{job.company}</p>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted">{job.summary}</p>
                <details className="group mt-3">
                  <summary className="w-fit cursor-pointer text-sm font-semibold text-link">
                    <span className="group-open:hidden">Show details</span>
                    <span className="hidden group-open:inline">Hide details</span>
                  </summary>
                  {job.details.map((d) => (
                    <div key={d.heading} className="mt-4">
                      <h4 className="font-semibold">{d.heading}</h4>
                      <ul className="mt-2 max-w-3xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                        {d.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </details>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* PROJECTS */}
      <section id="projects" className={`${wrap} scroll-mt-20 pb-20`}>
        <h2 className={h2}>Projects</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {featured.map((p, i) => (
            <article
              key={p.slug}
              className={
                i === 0
                  ? "flex flex-col justify-between gap-8 rounded-3xl bg-cobalt p-7 text-white lg:row-span-2"
                  : `${tile} grid gap-4 sm:grid-cols-[9rem_1fr]`
              }
            >
              <p className={i === 0 ? "text-7xl font-extrabold tracking-tighter text-tang sm:text-8xl" : "text-5xl font-extrabold tracking-tighter text-link"}>
                {p.metric!.value}
                <span className={`mt-1 block text-sm font-semibold tracking-normal ${i === 0 ? "text-white" : "text-muted"}`}>
                  {p.metric!.label}
                </span>
              </p>
              <div>
                <h3 className={i === 0 ? "text-2xl font-bold tracking-tight sm:text-3xl" : "text-lg font-bold tracking-tight"}>
                  <Link href={`/projects/${p.slug}`} className="underline-offset-4 hover:underline">
                    {p.title}
                  </Link>
                </h3>
                <p className={`mt-2 leading-relaxed ${i === 0 ? "text-lg" : "text-sm text-muted"}`}>{p.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-muted">
          Also:{" "}
          {others.map((p, i) => (
            <span key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="inline-block py-1 underline underline-offset-4 hover:text-ink">
                {p.title}
              </Link>
              {i < others.length - 1 ? ", " : ". "}
            </span>
          ))}
          <Link href="/projects" className={moreLink}>
            View all projects
          </Link>
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className={`${wrap} scroll-mt-20 pb-20`}>
        <h2 className={h2}>Skills and tools</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((g, i) => (
            <div key={g.label} className={i === 1 || i === 3 ? "rounded-3xl bg-soft p-6" : tile}>
              <h3 className="text-lg font-bold tracking-tight">{g.label}</h3>
              <ul className="mt-3 space-y-1 text-sm leading-relaxed text-muted">
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* WRITING AND CASE STUDIES */}
      <section id="insights" className={`${wrap} scroll-mt-20 pb-20`}>
        <h2 className={h2}>Writing and case studies</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold">Latest writing</h3>
            <ul className="mt-2 divide-y divide-line">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group block py-4">
                    <span className="text-sm text-muted">{monthYear(post.date)}</span>
                    <span className="block text-lg font-semibold group-hover:text-link">{post.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blog#writing" className={moreLink}>
              View all articles
            </Link>
          </div>
          <div id="academic-projects" className="scroll-mt-20">
            <h3 className="text-lg font-bold">Product case studies</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {getAcademicPosts().map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className={`${tile} block hover:border-cobalt`}>
                  <span className="text-sm text-muted">{post.subcategory}</span>
                  <span className="mt-1 block text-xl font-bold tracking-tight">
                    {post.title.replace(/ Case Study:.*$/, "")}
                  </span>
                </Link>
              ))}
            </div>
            <Link href="/blog#academic-projects" className={`${moreLink} mt-4`}>
              Read case studies
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={`${wrap} scroll-mt-20 pb-10`}>
        <div className="rounded-3xl bg-cobalt px-6 py-12 text-white sm:px-12">
          <h2 className={h2}>Let&apos;s connect</h2>
          <p className="mt-3 max-w-xl text-lg">
            Questions about growth analytics, lifecycle management or personalisation? Get in touch.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-semibold">
            <a href={`mailto:${SITE.email}`} className="rounded-full bg-tang px-6 py-3 break-all text-night">
              {SITE.email}
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              LinkedIn
            </a>
            <a href={`tel:${SITE.phone}`} className="underline underline-offset-4">
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Extra bottom padding keeps the chat button clear of the text. */}
      <footer className={`${wrap} pt-4 pb-28 text-sm text-muted`}>
        © {new Date().getFullYear()} Aditya Sinha. Based in {SITE.location}.
      </footer>
    </PageShell>
  );
}
