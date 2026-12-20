import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FinKids – парите, обяснени истински",
    short_name: "FinKids",
    description: "Кратки уроци и мини-игри за пари на български, за 14–18 години.",
    start_url: "/#pateka",
    display: "standalone",
    background_color: "#0b0f17",
    theme_color: "#0b0f17",
    lang: "bg",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
