"use client";

import Script from "next/script";
import { useEffect } from "react";
import { adsId, olcumAcik, donusumBildir } from "@/lib/olcum";

/**
 * Google Ads etiketi + tıklama dinleyicisi.
 *
 * Sayfalardaki Ara / WhatsApp butonlarında zaten `data-cta` ve `data-bolge`
 * nitelikleri var. Her butona ayrı ayrı dokunmak yerine tek bir yetkilendirilmiş
 * (delegated) dinleyici kullanıyoruz: yeni bir buton eklendiğinde otomatik ölçülür.
 */
export function Olcum() {
  useEffect(() => {
    if (!olcumAcik) return;

    function tiklama(e: MouseEvent) {
      const hedef = e.target as HTMLElement | null;
      const bag = hedef?.closest<HTMLElement>("[data-cta]");
      if (!bag) return;

      const tur = bag.dataset.cta;
      const bolge = bag.dataset.bolge;

      if (tur === "tel") donusumBildir("arama", bolge);
      else if (tur === "whatsapp") donusumBildir("whatsapp", bolge);
    }

    document.addEventListener("click", tiklama);
    return () => document.removeEventListener("click", tiklama);
  }, []);

  if (!olcumAcik) return null;

  return (
    <>
      <Script
        id="ads-kaynak"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`}
      />
      <Script id="ads-kurulum" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('js',new Date());
gtag('config','${adsId}');`}
      </Script>
    </>
  );
}
