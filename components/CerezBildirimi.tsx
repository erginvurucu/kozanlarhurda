"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { olcumAcik } from "@/lib/olcum";
import { rizayiOku, rizayiYaz, izleriSil, RIZA_OLAYI, type Riza } from "@/lib/cerez";

/** Footer'daki "Çerez Tercihleri" bağlantısının tetiklediği olay. */
export const PANELI_AC = "kh-cerez-panelini-ac";

/**
 * Çerez bildirimi.
 *
 * İlk girişte alttan bir şerit çıkar. Kullanıcı karar verene kadar hiçbir
 * reklam script'i yüklenmez (KVKK: zorunlu olmayan çerezler için önceden
 * açık rıza). Karardan sonra şerit bir daha görünmez; kullanıcı dilediği an
 * footer'daki "Çerez Tercihleri" ile geri açıp kararını değiştirebilir.
 *
 * Ölçüm kapalıyken (reklam kimliği girilmemişken) site hiç çerez kullanmaz,
 * bu yüzden bildirim de gösterilmez — soracak bir şey yoktur.
 */
export function CerezBildirimi() {
  const [riza, setRiza] = useState<Riza>("sorulmadi");
  const [gorunur, setGorunur] = useState(false);
  const [hazir, setHazir] = useState(false);

  useEffect(() => {
    if (!olcumAcik) return;
    const mevcut = rizayiOku();
    setRiza(mevcut);
    setGorunur(mevcut === "sorulmadi");
    setHazir(true);

    const ac = () => {
      setRiza(rizayiOku());
      setGorunur(true);
    };
    window.addEventListener(PANELI_AC, ac);
    return () => window.removeEventListener(PANELI_AC, ac);
  }, []);

  const karar = useCallback((deger: Riza) => {
    /* Onay geri alınıyorsa önce bırakılmış çerezleri temizle. */
    if (deger === "ret") izleriSil();
    rizayiYaz(deger);
    setRiza(deger);
    setGorunur(false);
  }, []);

  if (!olcumAcik || !hazir || !gorunur) return null;

  const kararVerilmis = riza !== "sorulmadi";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cerez-baslik"
      className="fixed inset-x-0 bottom-0 z-[60] border-t-2 border-fistik-500 bg-lacivert-900 text-white shadow-[0_-8px_30px_rgba(0,0,0,.35)] md:bottom-4 md:left-4 md:right-auto md:max-w-md md:border-2 md:rounded-sm"
    >
      <div className="px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:pb-5">
        <p className="etiket etiket-fistik">Çerez bilgilendirmesi</p>

        <h2 id="cerez-baslik" className="mt-2 text-lg font-bold leading-snug text-white">
          {kararVerilmis ? "Çerez tercihlerinizi değiştirin" : "Bu sitede çerez kullanıyoruz"}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-kurum-300">
          Sitenin çalışması için gereken çerezler her zaman açıktır. Bunun
          dışında, reklamlarımızın işe yarayıp yaramadığını ölçmek için
          Google Ads çerezlerini kullanmak istiyoruz. Bunlar yalnızca siz
          onay verirseniz çalışır.{" "}
          <Link href="/gizlilik#cerezler" className="text-fistik-400 underline underline-offset-2 hover:text-fistik-300">
            Ayrıntılı bilgi
          </Link>
        </p>

        {kararVerilmis && (
          <p className="mt-3 text-sm text-kurum-400">
            Şu anki tercihiniz:{" "}
            <strong className={riza === "kabul" ? "text-fistik-400" : "text-white"}>
              {riza === "kabul" ? "Kabul edildi" : "Reddedildi"}
            </strong>
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => karar("kabul")}
            className="dugme dugme-fistik flex-1 px-5 py-3 text-sm"
          >
            Kabul ediyorum
          </button>
          <button
            type="button"
            onClick={() => karar("ret")}
            className="dugme dugme-cerceve-acik flex-1 px-5 py-3 text-sm"
          >
            Reddet
          </button>
        </div>
      </div>
    </div>
  );
}

/** Footer'a konan bağlantı — bildirimi her zaman geri açar. */
export function CerezTercihleriBaglantisi({ className = "" }: { className?: string }) {
  const [gosterilsin, setGosterilsin] = useState(false);

  /* Ölçüm kapalıyken çerez yok, dolayısıyla düzenlenecek tercih de yok. */
  useEffect(() => setGosterilsin(olcumAcik), []);
  if (!gosterilsin) return null;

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
