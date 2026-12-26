import SiteHeader from "@/components/SiteHeader";

export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <SiteHeader />
      <main>{children}</main>
    </div>
  );
}
