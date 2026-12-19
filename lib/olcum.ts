/* Google Ads dönüşüm ölçümü.
   Hesap ve dönüşüm etiketleri ortam değişkeninden gelir; kodda kimlik tutulmaz.
   Değişken tanımlı değilse hiçbir script yüklenmez — site bugünkü gibi
   çerezsiz çalışmaya devam eder. */

export const adsId = process.env.NEXT_PUBLIC_ADS_ID ?? "";

/** Reklam ölçümü açık mı? Hesap kimliği girilmeden hiçbir şey yüklenmez. */
export const olcumAcik = adsId.startsWith("AW-");

/** Dönüşüm türleri — Google Ads panelinde açılacak üç dönüşüm eylemi. */
export const etiketler = {
  arama: process.env.NEXT_PUBLIC_ADS_ETIKET_ARAMA ?? "",
  whatsapp: process.env.NEXT_PUBLIC_ADS_ETIKET_WHATSAPP ?? "",
  form: process.env.NEXT_PUBLIC_ADS_ETIKET_FORM ?? "",
} as const;

export type DonusumTuru = keyof typeof etiketler;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Bir dönüşümü Google Ads'e bildirir.
 * Etiket tanımlı değilse sessizce çıkar — yanlış veri göndermektense
 * hiç göndermemek yeğdir.
 */
export function donusumBildir(tur: DonusumTuru, bolge?: string) {
  if (!olcumAcik) return;
  const etiket = etiketler[tur];
  if (!etiket) return;
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  window.gtag("event", "conversion", {
    send_to: `${adsId}/${etiket}`,
    /* Bölge bilgisi, hangi ilçenin dönüşüm getirdiğini ayırmak için. */
    bolge: bolge ?? "genel",
  });
}
