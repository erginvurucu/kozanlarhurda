import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ilceBul, mahalleBul, tumMahalleRotalari } from "@/data/ilceler";
import { site, telLink } from "@/lib/site";
import { LeadForm } from "@/components/LeadForm";
import { StickyCallBar, CtaBlok, PhoneIcon } from "@/components/Cta";
import {
  faqSchema,
  serviceSchema,
  breadcrumbSchema,
  jsonLd,
} from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return tumMahalleRotalari();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ilce: string; mahalle: string }>;
}): Promise<Metadata> {
  const { ilce: iSlug, mahalle: mSlug } = await params;
  const ilce = ilceBul(iSlug);
  const mahalle = mahalleBul(iSlug, mSlug);
  if (!ilce || !mahalle) return {};

  /* Google <title> etiketini ~60 karakterde kesiyor. Marka eki 17 karakter
     yediginden uzun mahalle adlarinda tam sablon sigmiyor; sigan en zengin
     secenek kullaniliyor. Sablon atlanip tam dize veriliyor (absolute). */
  const adaylar = [
    `${mahalle.ad} Hurdacı — ${ilce.ad} Hurda Alımı | ${site.name}`,
    `${mahalle.ad} Hurdacı — ${ilce.ad} | ${site.name}`,
    `${mahalle.ad} Hurdacı — ${ilce.ad} Hurda Alımı`,
  ];
  const baslik = adaylar.find((a) => a.length <= 60) ?? adaylar[adaylar.length - 1];

  /* Telefon + somut vaat; ~155 karakterlik alanin tamami kullaniliyor.
     Onceki metin 95 karakterde kaliyor ve alanin yarisini bos birakiyordu. */
  const bas = `${mahalle.ad} hurdacı ☎ ${site.phoneDisplay} — ${ilce.ad} ${mahalle.ad}'de yerinde hurda alımı. `;
  const uzun = `${bas}Keşif ve indirme ücretsiz, kalibreli kantarla tartım, ödeme teslim anında nakit.`;
  const kisa = `${bas}İndirme dahil, kantarla tartım, ödeme anında nakit.`;
  const aciklama = uzun.length <= 160 ? uzun : kisa;

  return {
    title: { absolute: baslik },
    description: aciklama,
    alternates: { canonical: `/${ilce.slug}/${mahalle.slug}` },
    openGraph: {
      title: baslik,
      description: aciklama,
      url: `${site.url}/${ilce.slug}/${mahalle.slug}`,
    },
  };
}

export default async function MahalleSayfasi({
  params,
}: {
  params: Promise<{ ilce: string; mahalle: string }>;
}) {
  const { ilce: iSlug, mahalle: mSlug } = await params;
  const ilce = ilceBul(iSlug);
  const mahalle = mahalleBul(iSlug, mSlug);
  if (!ilce || !mahalle) notFound();

  const kardesler = (ilce.altSayfalar ?? []).filter((m) => m.slug !== mahalle.slug);
  const sss = mahalle.sss ?? ilce.sss.slice(0, 3);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav aria-label="Kırıntı yolu" className="text-sm text-kurum-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-lacivert-600">
                Ana Sayfa
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/${ilce.slug}`} className="hover:text-lacivert-600">
                {ilce.ad}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-kurum-700">{mahalle.ad}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_400px]">
          <article>
            <h1 className="text-4xl font-bold leading-tight text-lacivert-900">
              {mahalle.ad} Hurdacı
            </h1>
            <p className="mt-4 text-lg text-kurum-600">
              {ilce.ad} {mahalle.ad} ve yakın çevresinde yerinde hurda alımı.
            </p>

            <a
              href={telLink}
              data-cta="tel"
              data-bolge={`${ilce.slug}-${mahalle.slug}`}
              className="mt-6 dugme dugme-ana px-6 py-3.5 text-lg"
            >
              <PhoneIcon className="h-5 w-5" aria-hidden="true" />
              {site.phoneDisplay}
            </a>

            <section className="mt-12">
              <h2 className="text-2xl font-bold text-lacivert-900">
                {mahalle.ad}&apos;de durum
              </h2>
              <p className="mt-4 leading-relaxed text-kurum-700">
                {mahalle.profil}
              </p>
            </section>

            <section className="mt-10 evrak zemin-kareli p-6">
              <h2 className="text-lg font-bold text-lacivert-900">
                {ilce.ad} geneli
              </h2>
              <p className="mt-3 leading-relaxed text-kurum-600">
                {ilce.erisim}
              </p>
              <Link
                href={`/${ilce.slug}`}
                className="mt-4 inline-block font-semibold text-lacivert-600 underline underline-offset-4"
              >
                {ilce.ad} hurdacı sayfasına git
              </Link>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-bold text-lacivert-900">
                Sık sorulanlar
              </h2>
              <div className="mt-6 divide-y divide-kurum-200 border-y border-kurum-200">
                {sss.map((x) => (
                  <details key={x.s} className="group py-5">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-lacivert-900">
                      {x.s}
                      <span
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-lacivert-600 transition group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-kurum-600">{x.c}</p>
                  </details>
                ))}
              </div>
            </section>

            {kardesler.length > 0 && (
              <section className="mt-12">
                <h2 className="text-xl font-bold text-lacivert-900">
                  {ilce.ad}&apos;ın diğer mahalleleri
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {kardesler.map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/${ilce.slug}/${m.slug}`}
                        className="inline-block rounded-sm border border-kurum-200 px-3.5 py-2 text-sm text-kurum-700 transition hover:border-fistik-500 hover:text-lacivert-600"
                      >
                        {m.ad} Hurdacı
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <CtaBlok bolge={`${ilce.ad} ${mahalle.ad}`} className="mt-14" />
          </article>

          <aside id="teklif" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <LeadForm varsayilanIlce={ilce.ad} />
          </aside>
        </div>
      </div>

      <StickyCallBar bolge={`${ilce.ad} ${mahalle.ad}`} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          serviceSchema({
            ad: `${mahalle.ad} Hurda Alımı`,
            aciklama: mahalle.profil,
            bolge: `${mahalle.ad}, ${ilce.ad}, İstanbul`,
            url: `${site.url}/${ilce.slug}/${mahalle.slug}`,
          })
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(faqSchema(sss))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { ad: "Ana Sayfa", url: "/" },
            { ad: ilce.ad, url: `/${ilce.slug}` },
            { ad: mahalle.ad, url: `/${ilce.slug}/${mahalle.slug}` },
          ])
        )}
      />
    </>
  );
}
