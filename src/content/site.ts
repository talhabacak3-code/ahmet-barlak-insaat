/**
 * Firma verisinin tek kaynağı.
 * Siteyi başka bir firmaya uyarlarken bu dosyayı ve /public/brand içeriğini değiştirmeniz yeterlidir.
 *
 * İÇERİK DÜRÜSTLÜĞÜ: Firmadan teyit edilmemiş bilgi eklemeyin. `placeholder: true`
 * olarak işaretli kayıtlar gerçek veri geldiğinde değiştirilmelidir.
 */

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  scope: string[];
  /** /public altındaki görsel (1600px). Aynı adın "-800" (mobil) ve "-thumb" (küçük kare) sürümleri de bulunmalı. */
  image: string;
  imageAlt: string;
};

export type Drawing = {
  floors: number;
  bays: number;
  roof: "flat" | "pitched" | "sawtooth";
  shopfront?: boolean;
  scaffold?: boolean;
};

export type Project = {
  slug: string;
  code: string;
  title: string;
  type: string;
  location: string;
  status: string;
  year?: string;
  /** /public altındaki fotoğraf yolu. Yoksa teknik çizim gösterilir. */
  image?: string;
  drawing: Drawing;
  placeholder?: boolean;
};

const address = {
  district: "Karaman",
  street: "Leylak Cd. No:24/B",
  postalCode: "03200",
  locality: "Merkez",
  city: "Afyonkarahisar",
  country: "TR",
};

/**
 * Bölüm aç/kapa. Projeler: firmanın gerçek proje bilgileri ve fotoğrafları gelene kadar kapalı.
 * true yapıldığında ana sayfa bölümü, /projeler sayfası, menü ve site haritası geri gelir.
 */
const features = { projects: false };

/** Menü; pafta numaraları görünen sıraya göre verilir (02'den başlar). */
const nav = [
  { href: "/kurumsal", label: "Kurumsal" },
  { href: "/hizmetler", label: "Hizmetler" },
  ...(features.projects ? [{ href: "/projeler", label: "Projeler" }] : []),
  { href: "/iletisim", label: "İletişim" },
].map((item, i) => ({ ...item, sheet: String(i + 2).padStart(2, "0") }));

export const site = {
  features,
  name: "Ahmet Barlak İnşaat & Mühendislik",
  shortName: "Ahmet Barlak İnşaat",
  wordmark: "ahmet barlak",
  tagline: "inşaat & mühendislik",
  // Kanonik adres: firmanın alan adı. GitHub Pages kopyası da bu adresi asıl adres olarak gösterir.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NODE_ENV === "production"
      ? "https://ahmetbarlakinsaat.com.tr"
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  description:
    "Afyonkarahisar merkezli inşaat ve mühendislik firması. Kaba inşaat taşeronluğu, müteahhitlik, proje yönetimi ve anahtar teslim uygulama hizmetlerinde tek muhatap.",
  phone: { display: "0532 270 80 47", href: "tel:+905322708047", e164: "+905322708047" },
  // Varsayım: 0532 hattı WhatsApp'ta aktif. Değilse `whatsapp: null` yapın.
  whatsapp: "905322708047" as string | null,
  address: {
    ...address,
    lines: [`${address.district}, ${address.street}`, `${address.postalCode} ${address.city} ${address.locality} / ${address.city}`],
    full: `${address.district}, ${address.street}, ${address.postalCode} ${address.city} ${address.locality}/${address.city}`,
  },
  // Google işletme kartından (25.12.2026). Değişirse kartla birlikte güncelleyin.
  hours: { label: "Pazartesi–Cumartesi, 09:00–18:00", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "18:00" },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/ahmetbarlakinsaatt/" },
    { label: "Facebook", href: "https://www.facebook.com/ahmetbarlakinsaat" },
  ],
  /** Google işletme kartının kalıcı harita bağlantısı. */
  mapHref: "https://www.google.com/maps?cid=14846474688833965149",
  coordinates: "38°45′ K · 30°32′ D",
  serviceArea: "Afyonkarahisar ve çevresi",

  nav,

  // Firmanın belirttiği hizmet kalemleri. Açıklama ve kapsam metinleri genel tanımlardır — firmadan teyit alınmalı.
  services: [
    {
      slug: "kaba-insaat-taseronluk",
      title: "Kaba İnşaat Taşeronluk Hizmeti",
      short: "Temel, kalıp, demir, beton ve duvar işlerinde uygulama ekibi.",
      description:
        "Müteahhit ve ana yüklenici firmalar adına kaba inşaat işlerini üstleniyoruz. Temelden karkasa her aşama, projeye ve iş programına uygun şekilde, mühendislik kontrolünde ilerler.",
      scope: ["Temel imalatı", "Kalıp, demir ve beton işleri", "Betonarme karkas", "Duvar ve kaba yapı işleri"],
      image: "/hizmetler/kaba-insaat-taseronluk.webp",
      imageAlt: "Güvenlik filesiyle çevrili, yapım aşamasındaki betonarme karkas",
    },
    {
      slug: "muteahhitlik",
      title: "Müteahhitlik Hizmeti",
      short: "Arsadan teslime, yapının sorumluluğu tek elde.",
      description:
        "Konut ve ticari yapılarda planlama, resmi süreçler, uygulama ve teslim tek bir sorumluluk altında yürütülür. Siz süreç boyunca tek bir muhatapla ilerlersiniz.",
      scope: ["Konut ve ticari yapılar", "Kat karşılığı projeler", "Ruhsat ve iskân süreçlerinin takibi", "Uygulama ve teslim"],
      image: "/hizmetler/muteahhitlik.webp",
      imageAlt: "Taş kaplamalı, yeni tamamlanmış çok katlı konut yapısı",
    },
    {
      slug: "proje-yonetimi-danismanlik",
      title: "Proje Yönetimi ve Danışmanlığı",
      short: "Keşif, maliyet ve takvimde doğru kararlar için mühendislik desteği.",
      description:
        "Yatırım kararından uygulamaya kadar projenizi mühendislik bakışıyla planlar ve yönetiriz. Keşif, metraj, maliyet ve iş programıyla süreci öngörülebilir hâle getiririz.",
      scope: ["Yerinde keşif ve ihtiyaç analizi", "Metraj ve maliyet hesabı", "İş programı ve takip", "Proje koordinasyonu"],
      image: "/hizmetler/proje-yonetimi-danismanlik.webp",
      imageAlt: "Şantiye ofisinde proje paftaları, baret ve iş programı",
    },
    {
      slug: "anahtar-teslim",
      title: "Anahtar Teslim Uygulama Hizmetleri",
      short: "Temelden son kat boyaya tek sözleşme, tek muhatap.",
      description:
        "Kaba inşaat, tesisat ve ince işlerin tek bir planla, tek bir muhatapla yürütüldüğü uygulama modeli. Sizin için süreç sade, sorumluluk net.",
      scope: ["Kaba inşaat", "Tesisat koordinasyonu", "İnce işler ve dış cephe", "Teslim öncesi kontroller"],
      image: "/hizmetler/anahtar-teslim.webp",
      imageAlt: "Teslime hazır yeni dairede taş tezgâh üzerinde anahtarlar",
    },
  ] satisfies Service[],

  process: [
    { title: "Keşif & İhtiyaç", text: "Arsa ya da yapı yerinde incelenir. İhtiyaç, bütçe ve takvim birlikte netleştirilir." },
    { title: "Proje & Hesap", text: "Mimari ve mühendislik projeleri koordine edilir; metraj ve maliyet çıkarılır." },
    { title: "Ruhsat & Planlama", text: "Resmi süreçler yürütülür, iş programı ve tedarik planı hazırlanır." },
    { title: "Uygulama", text: "Temelden çatıya kaba ve ince işler, planlanan iş programına göre ilerler." },
    { title: "Teslim & Destek", text: "Kontroller tamamlanır, yapı teslim edilir. Teslimden sonra da ulaşılabilir kalırız." },
  ],

  // Hizmetler sayfasındaki sorular. Yanıtlar yukarıdaki kapsamlara dayanır — firmadan teyit alınmalı.
  faq: [
    {
      question: "Kaba inşaat neleri kapsar?",
      answer: "Kaba inşaat; temel imalatını, kalıp, demir ve beton işlerini, betonarme karkası ve duvar işlerini kapsar. Tesisat ve ince işler bu kapsamın dışındadır.",
    },
    {
      question: "Anahtar teslim ile kaba inşaat arasındaki fark nedir?",
      answer: "Kaba inşaat yapının taşıyıcı sistemini ve duvarlarını kapsar. Anahtar teslim uygulamada tesisat koordinasyonu, ince işler, dış cephe ve teslim öncesi kontroller de aynı sözleşmeye girer.",
    },
    {
      question: "Afyonkarahisar'da kat karşılığı çalışıyor musunuz?",
      answer: "Evet. Müteahhitlik hizmetimiz kat karşılığı projeleri de kapsar. Koşullar, arsa yerinde incelendikten sonra birlikte görüşülür.",
    },
    {
      question: "Ruhsat ve iskân işlemlerini kim takip eder?",
      answer: "Müteahhitlik hizmetinde ruhsat ve iskân süreçlerinin takibi kapsama dahildir. Resmi süreçleri şantiyeyle aynı plan içinde yürütürüz.",
    },
    {
      question: "Hangi bölgelerde çalışıyorsunuz?",
      answer: "Afyonkarahisar ve çevresinde çalışıyoruz. Merkezimiz Karaman Mahallesi, Leylak Caddesi'nde.",
    },
  ],

  principles: [
    { title: "Önce hesap", text: "Her karar ölçüye, keşfe ve mühendislik hesabına dayanır. Tahminle değil, veriyle ilerleriz." },
    { title: "Tek muhatap", text: "Proje, resmi süreç ve şantiye aynı masada yönetilir. Kime soracağınızı her zaman bilirsiniz." },
    { title: "Açık iletişim", text: "İş programı, maliyet kalemleri ve ilerleme düzenli olarak sizinle paylaşılır." },
    { title: "Yerinde bilgi", text: "Afyonkarahisar'da, şantiyeye yakın çalışırız. Yakın olmak hızlı karar vermek demektir." },
  ],

  // YER TUTUCU: Firmanın gerçek projeleri geldiğinde değiştirin (başlık, konum, yıl, görsel).
  projects: [
    { slug: "konut-01", code: "KNT-01", title: "Apartman Yapısı", type: "Konut", location: "Afyonkarahisar", status: "Bilgi eklenecek", drawing: { floors: 5, bays: 4, roof: "flat" }, placeholder: true },
    { slug: "ticari-01", code: "TCR-01", title: "Ticari Yapı", type: "Ticari", location: "Afyonkarahisar", status: "Bilgi eklenecek", drawing: { floors: 3, bays: 5, roof: "flat", shopfront: true }, placeholder: true },
    { slug: "mustakil-01", code: "MST-01", title: "Müstakil Konut", type: "Konut", location: "Afyonkarahisar", status: "Bilgi eklenecek", drawing: { floors: 2, bays: 3, roof: "pitched" }, placeholder: true },
    { slug: "donusum-01", code: "KD-01", title: "Dönüşüm Yapısı", type: "Kentsel Dönüşüm", location: "Afyonkarahisar", status: "Bilgi eklenecek", drawing: { floors: 6, bays: 3, roof: "flat" }, placeholder: true },
    { slug: "endustriyel-01", code: "END-01", title: "Depo & Atölye", type: "Endüstriyel", location: "Afyonkarahisar", status: "Bilgi eklenecek", drawing: { floors: 1, bays: 6, roof: "sawtooth" }, placeholder: true },
    { slug: "tadilat-01", code: "TDL-01", title: "Cephe Yenileme", type: "Tadilat", location: "Afyonkarahisar", status: "Bilgi eklenecek", drawing: { floors: 4, bays: 3, roof: "flat", scaffold: true }, placeholder: true },
  ] satisfies Project[],
};

/** Sayfanın menüdeki pafta numarası (menüde yoksa "—"). */
export const sheetOf = (href: string) => site.nav.find((n) => n.href === href)?.sheet ?? "—";

export const whatsappHref = (text?: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}` : null;

/** Hizmete özel WhatsApp bağlantısı; WhatsApp tanımlı değilse iletişim formuna (hizmet seçili) düşer. */
export const serviceHref = (service: Pick<Service, "slug" | "title">) =>
  whatsappHref(`Merhaba, "${service.title}" hakkında bilgi almak istiyorum.`) ?? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/iletisim/?hizmet=${service.slug}`;

/** /public altındaki dosya yolu — GitHub Pages alt yol önekiyle. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.full)}`;
