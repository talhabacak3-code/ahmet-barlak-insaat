import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { ContactFinale } from "@/components/sections/ContactFinale";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { notFound } from "next/navigation";
import { sheetOf, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Projeler | Ahmet Barlak İnşaat",
  description: `${site.name} proje portföyü: Afyonkarahisar'da tamamlanan ve devam eden projeler.`,
  path: "/projeler/",
});

export default function ProjelerPage() {
  // Bölüm kapalıyken bu adres 404 döner (bkz. site.features.projects).
  if (!site.features.projects) notFound();
  return (
    <>
      <PageHero
        sheet={sheetOf("/projeler")}
        eyebrow="Projeler"
        lines={["Her proje", <>bir <em className="italic text-brand">pafta.</em></>]}
        lead="Tamamlanan ve devam eden işlerimiz; türü, konumu ve durumuyla teknik bir kayıt olarak."
      />
      <ProjectsGrid projects={site.projects} />
      <ContactFinale heading="Sıradaki pafta sizin projeniz olsun." />
    </>
  );
}
