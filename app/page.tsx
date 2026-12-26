import type { Metadata } from "next";
import Home from "@/components/Home";
import { buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = buildHomeMetadata();

export default function Page() {
  return <Home />;
}
