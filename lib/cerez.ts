/* Çerez rızası.
   KVKK Çerez Uygulamaları Rehberi: zorunlu olmayan çerezler (reklam, ölçüm)
   ancak kullanıcı ONAY VERDİKTEN SONRA yerleştirilebilir. Bu yüzden varsayılan
   "reddedildi"dir ve onay gelene kadar hiçbir script yüklenmez. */

export type Riza = "kabul" | "ret" | "sorulmadi";

const ANAHTAR = "kh_cerez_rizasi";

/** Rıza değiştiğinde pencereye yayılan olay. */
export const RIZA_OLAYI = "kh-cerez-rizasi-degisti";

export function rizayiOku(): Riza {
  if (typeof window === "undefined") return "sorulmadi";
  try {
    const d = window.localStorage.getItem(ANAHTAR);
    return d === "kabul" || d === "ret" ? d : "sorulmadi";
  } catch {
    /* Gizli sekmede localStorage kapalı olabilir; o hâlde hiç izlemeyiz. */
    return "sorulmadi";
  }
}

export function rizayiYaz(deger: Riza) {
  if (typeof window === "undefined") return;
  try {
    if (deger === "sorulmadi") window.localStorage.removeItem(ANAHTAR);
    else window.localStorage.setItem(ANAHTAR, deger);
  } catch {
    /* yazılamazsa sessizce geç */
  }
  window.dispatchEvent(new CustomEvent(RIZA_OLAYI, { detail: deger }));
}

/**
 * Onay geri alındığında daha önce bırakılmış çerezleri siler.
 * Google Ads first-party olarak _gcl_* bırakır; ölçüm eklenirse _ga* da olur.
 */
export function izleriSil() {
  if (typeof document === "undefined") return;

  const alanlar = [
    window.location.hostname,
    `.${window.location.hostname}`,
    `.${window.location.hostname.split(".").slice(-2).join(".")}`,
  ];

  for (const ham of document.cookie.split(";")) {
    const ad = ham.split("=")[0]?.trim();
    if (!ad) continue;
    if (!/^(_gcl|_ga|_gid|__gads|__gpi)/.test(ad)) continue;

    for (const alan of alanlar) {
      document.cookie = `${ad}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${alan}`;
    }
    document.cookie = `${ad}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}
