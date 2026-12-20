import type { MetadataRoute } from "next";
import { withBase } from "@/lib/base";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FinKids – парите, обяснени истински",
    short_name: "FinKids",
    description: "Кратки уроци и мини-игри за пари на български, за 14–18 години.",
    start_url: withBase("/#pateka"),
    display: "standalone",
    background_color: "#0b0f17",
    theme_color: "#0b0f17",
    lang: "bg",
    icons: [
      { src: withBase("/icon.svg"), sizes: "any", type: "image/svg+xml" },
      { src: withBase("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
