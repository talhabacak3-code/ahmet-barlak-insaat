import { site } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: site.faq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

/** Sorular ve yanıtlar — hepsi açık durur; okumak için tıklama gerekmez. */
export function Faq() {
  return (
    <section aria-labelledby="sorular-baslik" className="border-t hairline">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell grid gap-12 py-[var(--section-y)] lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+32px)]">
            <p className="label text-brand">
              <span aria-hidden="true">§ </span>Sorular
            </p>
            <h2 id="sorular-baslik" data-reveal="lines" className="display mt-6 text-h2">
              İşe başlamadan önce.
            </h2>
          </div>
        </div>
        <div className="border-b hairline lg:col-span-8">
          {site.faq.map((f) => (
            <div key={f.question} className="grid gap-4 border-t hairline py-8 md:grid-cols-2 md:gap-6 md:py-10">
              <h3 className="display text-h3">{f.question}</h3>
              <p className="max-w-xl leading-relaxed text-ink/80">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
