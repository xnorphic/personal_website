import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight whitespace-nowrap">
          Aditya Sinha
        </Link>
        <div className="flex items-center gap-2 sm:gap-6">
          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-medium text-muted hover:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden rounded-full bg-cobalt px-4 py-2 text-sm font-semibold text-white hover:bg-cobalt-deep sm:block"
          >
            Contact
          </Link>
          {/* Native disclosure: the mobile menu needs no JavaScript. */}
          <details className="relative md:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-line bg-surface px-4 text-sm font-semibold">
              Menu
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-2 w-48 rounded-2xl border border-line bg-surface p-2 shadow-lg">
              {[...LINKS, { label: "Contact", href: "/contact" }].map((l) => (
                <a key={l.href} href={l.href} className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-soft">
                  {l.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
