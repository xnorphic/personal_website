import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aditya Sinha — Growth Analytics & CLM",
    short_name: "Aditya Sinha",
    description:
      "Personal site of Aditya Sinha, growth analytics and customer lifecycle management leader.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f2f8",
    theme_color: "#6366f1",
    icons: [
      { src: "/favicon.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
  };
}
