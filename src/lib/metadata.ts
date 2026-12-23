import type { Metadata } from "next";
import { site } from "@/content/site";

export const ogImage = { url: "/og.png", width: 1200, height: 630, alt: `${site.name} — Afyonkarahisar` };

/** Sayfa metadata'sı (title: arama sonucunda görünen tam başlık): openGraph alt sayfada üzerine yazıldığı için ortak alanlar her sayfada tekrar verilir. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: site.name,
      title,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
