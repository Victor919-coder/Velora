import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Velora — dating across every background",
    short_name: "Velora",
    description:
      "Inclusive dating with real compatibility depth, a usable free tier, and safety that is never paywalled.",
    start_url: "/discover",
    display: "standalone",
    background_color: "#0b0710",
    theme_color: "#ff2d6f",
    orientation: "portrait",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}