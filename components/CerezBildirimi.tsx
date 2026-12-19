"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { rizayiOku, rizayiYaz, izleriSil, RIZA_OLAYI, type Riza } from "@/lib/cerez";

/** Köşedeki düğmenin ve footer bağlantısının tetiklediği olay. */
export const PANELI_AC = "kh-cerez-panelini-ac";

type Ekran = "kapali" | "ilk" | "panel";

/**
 * Çerez bildirimi — iki aşamalı.
 *
 * 1. İlk giriş: tek butonlu kısa bilgilendirme ("Anladım"). Basıldığında
 *    reklam ölçümü açılır ve şerit bir daha görünmez.
 * 2. Sonrası: sol alt köşede küçük bir düğme kalır; oradan panel açılıp
 *    ölçüm çerezleri istenildiği an kapatılıp tekrar açılabilir.
 *
 * Karar verilmeden hiçbir Google kaynağı yüklenmez (bkz. Olcum.tsx).
 */
export function CerezBildirimi() {
  const [ekran, setEkran] = useState<Ekran>("kapali");
  const [riza, setRiza] = useState<Riza>("sorulmadi");
  const [hazir, setHazir] = useState(false);

  useEffect(() => {
    const mevcut = rizayiOku();
    setRiza(mevcut);
    setEkran(mevcut === "sorulmadi" ? "ilk" : "kapali");
    setHazir(true);

    const ac = () => {
      setRiza(rizayiOku());
      setEkran("panel");
    };
    window.addEventListener(PANELI_AC, ac);
    return () => window.removeEventListener(PANELI_AC, ac);
  }, []);

  const yaz = useCallback((deger: Riza) => {
    if (deger === "ret") izleriSil();
    rizayiYaz(deger);
    setRiza(deger);
  }, []);

  if (!hazir) return null;

  /* ---- 1. aşama: ilk bilgilendirme ---- */
  if (ekran === "ilk") {
    return (
      <div
        role="dialog"
        aria-labelledby="cerez-baslik"
        className="fixed inset-x-3 bottom-3 z-[60] max-w-sm rounded-sm border-2 border-fistik-500 bg-lacivert-900 text-white shadow-[0_8px_30px_rgba(0,0,0,.4)] sm:inset-x-auto sm:left-4 sm:bottom-4"
      >
        <div className="px-5 py-5">
          <p className="etiket etiket-fistik">Gizliliğiniz bizim için değerli</p>

          <h2 id="cerez-baslik" className="mt-2 text-lg font-bold leading-snug text-white">
            Gizliliğiniz, sizin tercihiniz
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-kurum-300">
            Hizmetimizi geliştirmek ve reklamlarımızın işe yarayıp yaramadığını
            ölçmek için çerez kullanıyoruz. Tercihinizi dilediğiniz zaman
            değiştirebilirsiniz.
          </p>

          <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
            <Link href="/gizlilik#cerezler" className="text-fistik-400 underline underline-offset-2 hover:text-fistik-300">
              Çerez Politikası
            </Link>
            <Link href="/kvkk" className="text-fistik-400 underline underline-offset-2 hover:text-fistik-300">
              Aydınlatma Metni
            </Link>
          </div>

          <button
            type="button"
            onClick={() => {
              yaz("kabul");
              setEkran("kapali");
            }}
            className="dugme dugme-fistik mt-5 w-full px-5 py-3 text-sm"
          >
            Anladım
          </button>
        </div>
      </div>
    );
  }

  /* ---- 2. aşama: tercih paneli ---- */
  if (ekran === "panel") {
    const acik = riza === "kabul";

    return (
      <div
        role="dialog"
        aria-labelledby="cerez-panel-baslik"
        className="fixed inset-x-3 bottom-3 z-[60] max-w-sm rounded-sm border-2 border-fistik-500 bg-lacivert-900 text-white shadow-[0_8px_30px_rgba(0,0,0,.4)] sm:inset-x-auto sm:left-4 sm:bottom-4"
      >
        <div className="px-5 py-5">
          <p className="etiket etiket-fistik">Çerez ayarları</p>

          <h2 id="cerez-panel-baslik" className="mt-2 text-lg font-bold leading-snug text-white">
            Çerezleri düzenleyin
          </h2>

          <div className="mt-4 space-y-3">
            <div className="rounded-sm border border-white/10 bg-white/5 px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">Zorunlu çerezler</p>
                <span className="etiket etiket-acik shrink-0">Her zaman açık</span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-kurum-400">
                Sitenin çalışması ve bu tercihinizin hatırlanması için gerekli.
              </p>
            </div>

            <div className="rounded-sm border border-white/10 bg-white/5 px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">Reklam ölçümü</p>
                <Anahtar
                  acik={acik}
                  etiket="Reklam ölçüm çerezleri"
                  degistir={() => yaz(acik ? "ret" : "kabul")}
                />
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-kurum-400">
                Reklamlarımızın işe yarayıp yaramadığını ölçer. Kapatırsanız
                bırakılmış çerezler silinir; site aynı şekilde çalışmaya devam eder.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEkran("kapali")}
            className="dugme dugme-fistik mt-5 w-full px-5 py-3 text-sm"
          >
            Kaydet ve kapat
          </button>
        </div>
      </div>
    );
  }

  /* ---- Köşedeki kalıcı düğme ---- */
  return <KoseDugmesi onClick={() => setEkran("panel")} />;
}

/** Sol alt köşedeki küçük düğme. Mobilde sabit Ara/WhatsApp çubuğunun üstünde durur. */
function KoseDugmesi({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Çerez tercihlerini düzenle"
      title="Çerez tercihlerini düzenle"
      className="fixed bottom-[72px] left-3 z-40 flex items-center gap-2 rounded-sm border border-lacivert-700 bg-lacivert-900/90 px-3 py-2 text-xs font-semibold text-kurum-300 shadow-lg backdrop-blur-sm transition-colors hover:border-fistik-500 hover:text-white md:bottom-4 md:left-4"
    >
      <CerezIkon className="h-4 w-4 text-fistik-500" aria-hidden="true" />
      Çerezler
    </button>
  );
}

/** Erişilebilir aç/kapa anahtarı. */
function Anahtar({
  acik,
  etiket,
  degistir,
}: {
  acik: boolean;
  etiket: string;
  degistir: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={acik}
      aria-label={etiket}
      onClick={degistir}
      className={`relative h-6 w-11 shrink-0 rounded-full border-2 transition-colors ${
        acik ? "border-fistik-500 bg-fistik-500" : "border-kurum-500 bg-kurum-700"
      }`}
    >
      <span
        className={`absolute top-[2px] h-4 w-4 rounded-full transition-all ${
          acik ? "left-[22px] bg-lacivert-900" : "left-[2px] bg-kurum-300"
        }`}
      />
    </button>
  );
}

function CerezIkon({ className = "", ...rest }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...rest}>
      <path d="M21.9 11.2a4 4 0 0 1-4.6-5.1 3.5 3.5 0 0 1-3.4-3.1A10 10 0 1 0 21.9 11.2ZM8 8.5a1.3 1.3 0 1 1 0-2.5 1.3 1.3 0 0 1 0 2.5Zm-.8 6a1.3 1.3 0 1 1 0-2.5 1.3 1.3 0 0 1 0 2.5Zm5 4a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm.6-7.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4.4 5.4a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z" />
    </svg>
  );
}

/** Footer bağlantısı — paneli her zaman geri açar. */
export function CerezTercihleriBaglantisi({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(PANELI_AC))}
      className={className}
    >
      Çerez Tercihleri
    </button>
  );
}
