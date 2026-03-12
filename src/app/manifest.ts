import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quase Tudo",
    short_name: "Quase Tudo",
    description:
      "Controle de estoque mobile-first para revendedoras e sacoleiras.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#fffdf8",
    theme_color: "#f7f1e5",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon?size=192",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon?size=512",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
