# Google Ads kurulum planı

Kaynak: Search Console, 18 Eylül – 17 Aralık 2026 (123 sorgu, 2.820 gösterim).
Hedefleme kararları tahmine değil, sitenin gerçekten göründüğü aramalara dayanıyor.

---

## 1. Önce bunu bil: nereye reklam VERMEYECEĞİZ

### a) Fiyat soran aramalar — bütçenin en hızlı yandığı yer

Search Console verisindeki en yüksek hacimli terimlerin büyük kısmı fiyat sorgusu:
`hurda bakır fiyatları`, `1 kilo bakır kaç tl`, `çolakoğlu hurda fiyatları`,
`kroman hurda fiyatları`, `güncel hurda fiyat listesi`…

Bu kişiler bir **rakam** arıyor, hurdacı aramıyor. Önemli bir kısmı da esnaf,
tüccar ve rakip. Tıklarlar, aramazlar. Hepsi negatif listeye girecek.

### b) Organik olarak zaten ilk sayfada olduğumuz yerler

| Sorgu | Konum | Durum |
|---|---|---|
| üsküdar hurdacı | 5,9 | 26 tıklama / %35,6 TO — reklam gereksiz |
| kızılpınar hurdacı | 7,5 | Organik düzeltilmeli, reklam değil |
| soğanlık hurdacı | 9,5 | Aynı |
| yakuplu hurdacı | 10,0 | Aynı |
| yenidoğan / veliköy / sarıgazi | 11–14 | Aynı |

Burada reklam vermek, kısmen bedava aldığımız tıklamaya para ödemek olur.
Sonra bakarız; başlangıçta hayır.

---

## 2. Reklam verilecek yerler

> **Hizmet alanı: Avrupa yakası + Trakya.** Anadolu yakası hedeflemeye dahil
> edilmiyor. Kartal, Üsküdar, Maltepe, Sancaktepe, Şile ve bunların mahalleleri
> reklam listesinden çıkarıldı.

### Kampanya A — İstanbul Avrupa, talebi kanıtlı ama organikte görünmez olduğumuz ilçeler

Bu sorgularda Google bizi zaten ilgili buluyor (gösterim alıyoruz) ama
sıralama 50'nin altında; organik düzelme aylar alır. Reklamın tam yeri burası.

| Anahtar kelime | Gösterim | Organik konum |
|---|---|---|
| arnavutköy hurdacı | 93 | 81,5 |
| beylikdüzü hurdacı | 36 | 89,6 |
| kıraç hurdacı | 35 | 67,0 |
| büyükçekmece hurdacı | 24 | 97,8 |
| sultangazi hurdacı | 16 | 56,7 |
| bahçelievler hurdacı | 14 | 68,1 |
| esenler hurdacı | 13 | 65,5 |
| eyüpsultan hurdacı | 11 | 53,4 |
| bakırköy hurdacı | 11 | 89,9 |
| esenyurt hurdacı | — | 88,5 |

Eşleme türü: **sentence (phrase)**. Varyantlar (`… hurdacı telefon numarası`,
`… hurdacılar`, `… hurda alan yerler`) otomatik yakalanır.

### Kampanya B — Trakya ve OSB, kurumsal iş

Hacim düşük ama tek iş çok daha büyük, rekabet daha az, tıklama maliyeti daha ucuz.
Hedefin kurumsal tarafa kayması tam olarak burayla örtüşüyor.

| Anahtar kelime | Gösterim | Organik konum |
|---|---|---|
| çerkezköy hurdacı | 34 | 89,0 |
| çorlu hurdacı | 9 | 69,9 |
| ikitelli organize sanayi hurdacı | 5 | 73,0 |
| kapaklı hurdacı | 5 | 51,6 |
| des sanayi sitesi hurdacı | 4 | 64,8 |
| velimeşe hurdacı | 1 | 51,0 |
| ergene hurdacı | 1 | 78,0 |

Buna ek olarak, veride henüz yok ama alıcısı olan kurumsal terimler:
`fabrika hurda alımı`, `toplu hurda alımı`, `sanayi hurdası alan firma`,
`hurda alım firması`, `periyodik hurda anlaşması`, `irsaliyeli hurda alımı`.

---

## 3. Negatif anahtar kelime listesi

Hesap seviyesinde tek liste yap, her iki kampanyaya da uygula.

**Fiyat / araştırma amaçlı**
fiyat, fiyatı, fiyatları, fiyat listesi, kaç tl, kaç para, ne kadar, kilosu,
güncel, borsa, lme, endeks, grafik, hesaplama, nedir, nasıl

**Rakip ve fabrika isimleri** (fiyat listesi arayanlar)
çolakoğlu, kroman, tekman, dallı, merzifon, icdaş, habaş, ekinciler, diler, sider

**İş arayanlar**
iş ilanı, iş ilanları, eleman, eleman aranıyor, iş arıyorum, maaş, kariyer, personel

**Araç hurda teşviki** — bu ayrı bir iş kolu (yetkili hurda tesisi gerekir)
hurdaya çıkarma, hurda belgesi, hurda teşvik, hurda teşviki, ötv indirimi,
araç hurdaya, hurda indirimi, plaka

**Genel çöp trafiği**
ücretsiz, bedava, oyun, mod, 2.el, ikinci el, satılık, kiralık, wikipedia

> Not: Formda "Hurda araç" seçeneği var, yani araç alıyoruz. Ama yukarıdaki
> liste **teşvik/ÖTV** aramalarını eliyor — onlar belge işi, hurda alımı değil.
> Araç hurdası için ayrı reklam istiyorsan söyle, ayrı grup kurarız.

---

## 4. Hesap ayarları — para kaybettiren varsayılanlar

Google bunları açık getiriyor, mutlaka değiştir:

1. **Kampanya türü:** Arama. "Görüntülü Reklam Ağı'nı dahil et" → **KAPALI**.
   "Arama ortakları" → **KAPALI**. (Açık kalırsa bütçe alakasız sitelere gider.)
2. **Konum hedefleme:** "Hedef konumlarınızdaki kişiler" seç.
   Varsayılan olan *"…veya ilgi duyan kişiler"* yurt dışından gelen
   alakasız tıklamaya para ödetir.
3. **Eşleme türü:** Başlangıçta yalnızca **sentence** ve **tam eşleme**.
   Geniş eşlemeyi ilk ay hiç kullanma — fiyat sorgularını içeri alır.
4. **Teklif stratejisi:** İlk 2–3 hafta "Tıklama Sayısını En Üst Düzeye Çıkarma"
   + maksimum TBM sınırı. Dönüşüm sayısı ~30'u geçince
   "Dönüşümleri En Üst Düzeye Çıkarma"ya geç. Önce geçersen Google kör optimize eder.
5. **Cihaz:** Mobil öncelikli. Search Console'da mobil konum 20,1, masaüstü çok geride.
6. **Uzantılar:** Çağrı uzantısı (en önemlisi), site bağlantısı, açıklama metni.
   **Konum uzantısı Google Business Profile gerektirir** — profil açılırsa
   hem reklam TO'su yükselir hem harita paketine girme şansı doğar.

---

## 5. Dönüşüm eylemleri

Google Ads panelinde **üç dönüşüm eylemi** aç, etiketlerini `.env` dosyasına gir.
Site tarafındaki kod hazır; kimlik girilene kadar hiçbir script yüklenmez.

| Eylem adı | Tür | Ortam değişkeni |
|---|---|---|
| Telefon tıklaması | Web sitesi → Telefon araması | `NEXT_PUBLIC_ADS_ETIKET_ARAMA` |
| WhatsApp tıklaması | Web sitesi → İletişim | `NEXT_PUBLIC_ADS_ETIKET_WHATSAPP` |
| Teklif formu | Web sitesi → Potansiyel müşteri formu | `NEXT_PUBLIC_ADS_ETIKET_FORM` |

Vercel → Settings → Environment Variables:

```
NEXT_PUBLIC_ADS_ID=AW-XXXXXXXXXX
NEXT_PUBLIC_ADS_ETIKET_ARAMA=xxxxxxxxxxxxxxxxx
NEXT_PUBLIC_ADS_ETIKET_WHATSAPP=xxxxxxxxxxxxxxxxx
NEXT_PUBLIC_ADS_ETIKET_FORM=xxxxxxxxxxxxxxxxx
```

Her dönüşüme bölge bilgisi de gidiyor, böylece hangi ilçenin gerçekten
iş getirdiğini ayırabiliriz.

> **KVKK:** Etiket devreye girdiği anda site çerez kullanmaya başlar.
> Şu an hiç çerez yok. Kimliği girmeden önce çerez bildirimi eklememiz
> ve gizlilik politikasını güncellememiz gerekiyor.

---

## 6. Reklam metinleri

Saha araştırmasında öne çıkan şeyler: şeffaf tartım, anında nakit, hız,
indirmenin dahil olması. Fiyat neredeyse hiç geçmiyor. Metinler buna göre.

**Başlıklar** (en fazla 30 karakter)

- `{KONUM} Hurdacı` — konum ekleme özelliğiyle
- Yerinde Hurda Alımı
- İndirme Dahil, Üste Para Yok
- Kalibreli Kantarla Tartım
- Ödeme Teslim Anında Nakit
- Aynı Gün Keşif ve Nakliye
- Ücretsiz Keşif
- Kozanlar Hurda
- 0530 840 46 87

Kurumsal kampanya için ek başlıklar:

- Fabrika ve OSB Hurda Alımı
- İrsaliyeli, Faturalı Alım
- Tonajlı Hurda Alımı
- Periyodik Anlaşma Yapılır

**Açıklamalar** (en fazla 90 karakter)

- Bakır, alüminyum, demir, paslanmaz. Keşif ve indirme ücretsiz. Ödeme teslim anında nakit.
- Tartımı gözünüzün önünde kalibreli kantarla yapıyoruz. Üste para istemeyiz.
- Fabrika, atölye ve OSB hurdası. İrsaliyeli ve faturalı alım, periyodik anlaşma.
- Avcılar merkezli, İstanbul ve Trakya geneli. Aynı gün ekip yönlendiriyoruz.

---

## 7. Açılış sayfaları

Ana sayfaya gönderme. Her reklam grubu kendi ilçe sayfasına gitsin:

| Reklam grubu | Açılış sayfası |
|---|---|
| Arnavutköy | `/arnavutkoy` |
| Kartal | `/kartal` |
| Beylikdüzü | `/beylikduzu` |
| Esenyurt / Kıraç | `/esenyurt` |
| Çerkezköy OSB | `/cerkezkoy` |
| Kurumsal / fabrika | `/kurumsal` |

Mobilde ekran altındaki sabit "Hemen Ara / WhatsApp" çubuğu bu sayfalarda
zaten var — reklamdan gelen trafiğin dönüşmesi için en kritik unsur bu.

---

## 8. "Sadece arama geldiğinde ödeyelim" — gerçek durum

**Google Ads çağrı başına ücret almaz. Her zaman tıklama başına ücret alır.**
Google'da arama başına ödeme diye bir fatura modeli yok.

Buna en yakın şey **Çağrı kampanyası**: reklam sadece telefon numarası ve
kısa bir metinden oluşur, siteye yönlendirmez. Kullanıcı numaraya dokunduğunda
telefon açılır ve ücret o dokunuş için alınır. Yani pratikte yalnızca arama
başlatanlar için ödeme yapılır — siteyi gezip fiyat bakan, araştıran kimseye
para ödenmez. İstediğin şeye en yakın kurulum bu.

### Türkiye'ye özel kısıt (doğrulandı)

Google'ın "yönlendirme numarası" (Google forwarding number) hizmeti
**30 ülkede var ve Türkiye bunların arasında değil.** Bunun sonucu:

| Ölçülebilen | Ölçülemeyen |
|---|---|
| Çağrı tıklaması sayısı | Aramanın bağlanıp bağlanmadığı |
| Tıklama başına maliyet | Konuşma süresi |
| Hangi anahtar kelimeden geldiği | Arayanın numarası |

Yani Google'a "sadece 60 saniyeden uzun aramaları dönüşüm say" diyemiyoruz.
Biri dokunup hemen kapatırsa da ücret ödenir.

**Çözüm manuel ama yeterli:** Ads panelindeki çağrı tıklaması sayısını
telefonun arama kaydıyla karşılaştırırız. Küçük bir işletmede bu fazlasıyla
çalışır, ve gerçek arama başına maliyeti net gösterir.

### Maliyet tavanı nasıl konur

Harcamayı arama sayısına bağlamanın yolu **Hedef EBM** (hedef edinme başına
maliyet): Google'a "bir dönüşüm için en fazla şu kadar ödeyeceğim" dersin,
üstüne çıkacak açık artırmalara girmez. Bunun çalışması için önce veri
birikmesi gerekir — ilk 2–3 hafta sabit günlük bütçeyle dönersin, sonra
gerçek arama başına maliyeti görüp tavanı koyarsın.

### Hangisiyle başlamalı

| | Çağrı kampanyası | Arama kampanyası (siteye) |
|---|---|---|
| Ödeme | Sadece arama dokunuşu | Her tıklama |
| Boşa harcama | Düşük | Yüksek |
| Ölçüm | Zayıf (süre yok) | Tam — arama, WhatsApp, form |
| WhatsApp talebi | **Gelmez** | Gelir |

Bu sektörde WhatsApp ciddi bir kanal; çağrı kampanyası onu tamamen kaçırır.
Buna karşılık istediğin maliyet kontrolünü en iyi o verir.

**Önerim:** Çağrı kampanyasıyla başla. Riski en düşük, sorduğun şeye en yakın
ve reklamın bu işte çalışıp çalışmadığını en ucuza öğretir. Arama başına
maliyeti gördükten sonra, sayı makulse siteye yönlendiren ikinci kampanyayı
açar, WhatsApp ve form taleplerini de toplarız.
