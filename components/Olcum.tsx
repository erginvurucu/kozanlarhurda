"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { adsId, olcumAcik, donusumBildir } from "@/lib/olcum";
import { rizayiOku, RIZA_OLAYI } from "@/lib/cerez";

/**
 * Google Ads etiketi + tıklama dinleyicisi.
 *
 * Script YALNIZCA kullanıcı çerez onayı verdikten sonra yüklenir
 * (KVKK: zorunlu olmayan çerezler için önceden açık rıza). Onay yoksa
 * sayfada hiçbir Google kaynağı bulunmaz.
 *
 * Ara / WhatsApp butonlarında zaten `data-cta` ve `data-bolge` nitelikleri
 * var; her butona ayrı kod yazmak yerine tek bir yetkilendirilmiş dinleyici
 * kullanıyoruz, böylece yeni buton eklendiğinde otomatik ölçülür.
 */
export function Olcum() {
  const [onayli, setOnayli] = useState(false);

  useEffect(() => {
    if (!olcumAcik) return;

    const tazele = () => setOnayli(rizayiOku() === "kabul");
    tazele();

    window.addEventListener(RIZA_OLAYI, tazele);
    return () => window.removeEventListener(RIZA_OLAYI, tazele);
  }, []);

  useEffect(() => {
    if (!onayli) return;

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
  }, [onayli]);

  if (!olcumAcik || !onayli) return null;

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
