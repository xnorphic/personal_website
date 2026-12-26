import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { EXPERIENCE, EDUCATION, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resume — Airtel, Careem, Good Glamm, Goldman Sachs",
  description:
    "Resume of Aditya Sinha: GM Customer Lifecycle Management at Airtel, previously Careem, Good Glamm Group, J.P. Morgan and Goldman Sachs.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Aditya Sinha — Resume",
    description:
      "Airtel, Careem, Good Glamm Group, J.P. Morgan and Goldman Sachs. Growth analytics and customer lifecycle management.",
    url: "/resume",
    images: [SITE.ogImage],
  },
};

export default function ResumePage() {
  return (
    <PageShell>
      <div className="p-8 lg:p-12">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-bold">Aditya Sinha</h1>
              <p className="text-lg text-muted">
                {`${SITE.headline}. Experience and education.`}
              </p>
              <hr className="mt-8 border-line" />
            </div>
          </div>

          <div>
            <div className="career-summary-card rounded-2xl border border-line p-6 bg-surface">
              <h2 className="text-2xl font-semibold mb-4">Career Summary</h2>
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <p className="flex-1 leading-relaxed text-muted">
                  I started in investment banking at Goldman Sachs and risk at
                  J.P. Morgan, then built growth analytics at Good Glamm Group and
                  Careem. Today I lead Customer Lifecycle Management at Airtel. My
                  work sits where applied ML, personalisation and commercial
                  judgement meet: 15% YoY revenue growth, $1.5M a month in
                  logistics savings and 35% lower discount dependency at Good
                  Glamm Group.
                </p>
                <Image
                  src="/pixel-grad.svg"
                  alt="Pixel-art graduate with a laptop, a computer chip and a rising bar chart"
                  width={208}
                  height={195}
                  unoptimized
                  className="w-52 h-auto rounded-2xl bg-cobalt p-2"
                />
              </div>
            </div>
          </div>

          <section className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold">Work Experience</h2>
            </div>
            <div className="timeline-container">
              <div className="timeline-track" aria-hidden="true" />
              {EXPERIENCE.map((job) => (
                <div key={job.id} className="timeline-item">
                  <div className="timeline-node" aria-hidden="true">
                    <div className="timeline-dot" />
                  </div>
                  <div className="timeline-card rounded-2xl border border-line p-6 mb-6 bg-surface">
                    <div className="flex justify-between items-start flex-wrap gap-2 mb-4">
                      <div className="space-y-1">
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        <p className="font-medium text-muted">
                          {job.company} - {job.location}
                        </p>
                      </div>
                      <span className="text-sm shrink-0 rounded-full bg-soft px-3 py-1 font-medium text-muted">
                        {job.period}
                      </span>
                    </div>
                    <p className="mb-4 leading-relaxed text-muted">
                      {job.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.tags.map((t) => (
                        <span
                          key={t}
                          className="text-xs rounded-full border border-line px-2.5 py-1 text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {job.details.map((d) => (
                      <div key={d.heading} className="mt-4">
                        <h4 className="text-sm font-semibold text-link mb-2 uppercase tracking-wide">
                          {d.heading}
                        </h4>
                        <ul className="space-y-1.5">
                          {d.points.map((p, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-muted leading-relaxed flex gap-2"
                            >
                              <span className="text-muted shrink-0 mt-0.5">
                                ›
                              </span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold">Education</h2>
            </div>
            <div className="space-y-6">
              {EDUCATION.map((e) => (
                <div key={e.school}>
                  <div className="rounded-2xl border border-line p-6 bg-surface">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <h3 className="text-xl font-semibold">{e.school}</h3>
                      <span className="text-sm shrink-0 rounded-full bg-soft px-3 py-1 font-medium text-muted">
                        {e.period}
                      </span>
                    </div>
                    <p className="leading-relaxed text-muted mt-3">
                      {e.degree}
                    </p>
                    <p className="leading-relaxed text-muted mt-3 text-sm">
                      {e.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div>
            <div className="text-center pt-4 pb-8">
              <a
                href={SITE.cv}
                download="aditya_sinha_resume.pdf"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-lg font-semibold text-white bg-cobalt hover:bg-cobalt-deep transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Download Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
