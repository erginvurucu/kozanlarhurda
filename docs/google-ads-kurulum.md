# Çağrı kampanyası — adım adım kurulum

Bu dosyadaki değerler kopyala-yapıştır içindir. Google Ads'i açıp sırayla uygula.
Strateji ve veri gerekçeleri için: `google-ads.md`

> **Site tarafında yapılacak bir şey yok.** Çağrı kampanyası siteye yönlendirmez,
> dönüşüm reklamın içindeki numaraya dokunmadır. Site çerezsiz kalır,
> çerez bildirimi gerekmez. Ölçüm kodu ikinci aşamaya kadar uykuda.

---

## 1. Kampanya oluşturma

**Hedef:** Potansiyel müşteri adayları
**Kampanya türü:** Arama
**Ulaşmak istediğiniz sonuçlar:** ☑ Telefon aramaları (yalnızca bunu işaretle)
**Telefon numarası:** 0530 840 46 87
**Kampanya adı:** `Çağrı – Avrupa Yakası`

---

## 2. Ayarlar — varsayılanları mutlaka değiştir

| Ayar | Değer | Neden |
|---|---|---|
| Arama ortakları | **KAPALI** | Bütçe alakasız sitelere gider |
| Görüntülü Reklam Ağı | **KAPALI** | Aynı |
| Konum seçenekleri | **"Hedef konumlarınızdaki kişiler"** | Varsayılan "…veya ilgi duyan" yurt dışına para ödetir |
| Diller | Türkçe | |
| Teklif stratejisi | Tıklama Sayısını En Üst Düzeye Çıkarma + **maks. TBM sınırı** | Veri yokken "Dönüşümleri En Üst Düzeye Çıkarma" kör optimize eder |
| Günlük bütçe | **150 ₺** (ilk 2 hafta) | Aşağıdaki nota bak |

> **Günlük bütçe bir tavandır, taahhüt değil.** Arnavutköy'de günde 20 kişi
> aramıyorsa Google 150 ₺'yi harcayamaz — ne kadar arama varsa o kadar harcar.
> İlk haftanın işi lead toplamak değil, **gerçek tıklama maliyetini öğrenmek.**

### Konumlar (yalnızca bunları ekle)

```
Arnavutköy, İstanbul
Beylikdüzü, İstanbul
Büyükçekmece, İstanbul
Esenyurt, İstanbul
Avcılar, İstanbul
Küçükçekmece, İstanbul
```

Anadolu yakası eklenmeyecek.

### Reklam programı — en önemli ayarlardan biri

```
Pazartesi – Cumartesi   08:00 – 19:00
```

**Telefonun açılamadığı saatte reklam dönmemeli.** Cevapsız arama, parası
ödenmiş kayıp müşteri demektir. Pazar çalışıyorsan ekle, çalışmıyorsan ekleme.

---

## 3. Anahtar kelimeler

Hepsi **sentence (phrase)** eşleme — tırnak içinde yapıştır.
Varyantlar (`… hurdacı telefon numarası`, `… hurdacılar`) otomatik yakalanır.

### Grup 1 — ilk hafta yalnızca bunlar

```
"arnavutköy hurdacı"
"beylikdüzü hurdacı"
"büyükçekmece hurdacı"
"esenyurt hurdacı"
"kıraç hurdacı"
"avcılar hurdacı"
```

### Grup 2 — tıklama maliyetini gördükten sonra ekle

```
"bahçelievler hurdacı"
"esenler hurdacı"
"bakırköy hurdacı"
"sultangazi hurdacı"
"eyüpsultan hurdacı"
"küçükçekmece hurdacı"
"hurda alan yerler"
"evden hurda alan"
"yerinde hurda alımı"
"hurdacı numarası"
```

---

## 4. Negatif anahtar kelimeler

Araçlar → Paylaşılan kitaplık → **Negatif anahtar kelime listesi** oluştur,
adını `Genel negatifler` koy, kampanyaya uygula. Tek tek girme, liste yap —
sonraki kampanyalarda da kullanırız.

```
fiyat
fiyatı
fiyatları
fiyat listesi
kaç tl
kaç para
ne kadar
kilosu
güncel
borsa
lme
endeks
grafik
hesaplama
nedir
nasıl
çolakoğlu
kroman
tekman
dallı
merzifon
icdaş
habaş
ekinciler
diler
sider
iş ilanı
iş ilanları
eleman
iş arıyorum
maaş
kariyer
personel
hurdaya çıkarma
hurda belgesi
hurda teşvik
hurda teşviki
ötv
araç hurdaya
hurda indirimi
plaka
ücretsiz
bedava
oyun
mod
2.el
ikinci el
satılık
kiralık
wikipedia
```

---

## 5. Reklam metni

Çağrı reklamı şu alanları ister:

| Alan | Değer | Karakter |
|---|---|---|
| İşletme adı | `Kozanlar Hurda` | 14 / 25 |
| Telefon numarası | `0530 840 46 87` | |
| Başlık 1 | `Yerinde Hurda Alımı` | 19 / 30 |
| Başlık 2 | `İndirme Dahil, Nakit Ödeme` | 26 / 30 |
| Açıklama 1 | `Bakır, alüminyum, demir, paslanmaz. Keşif ve indirme ücretsiz. Ödeme teslim anında nakit.` | 89 / 90 |
| Açıklama 2 | `Tartım gözünüzün önünde, kalibreli kantarla. Aynı gün ekip yönlendiriyoruz.` | 75 / 90 |
| Doğrulama URL'si | `https://www.kozanlarhurda.com/` | |

Doğrulama URL'si zorunlu: Google numaranın sana ait olduğunu siteden teyit eder.
Sitede numara zaten her sayfada var, sorun çıkmaz.

### Açıklama metni varlıkları (callout)

```
İndirme ve nakliye dahil
Kalibreli kantarla tartım
Teslimde nakit ödeme
Aynı gün keşif
İrsaliyeli alım
```

---

## 6. İlk hafta ne yapacağız

Reklamlar döndükten sonra bakacağımız tek şey **gerçek arama başına maliyet**.

Google "konuşma süresi"ni Türkiye'de ölçemiyor (yönlendirme numarası
Türkiye'de yok), o yüzden kontrolü elle yapacağız:

| Kaynak | Bakılacak |
|---|---|
| Google Ads | Çağrı tıklaması sayısı, toplam harcama |
| Telefonun arama kaydı | Gerçekten kaç arama geldi, kaçı işe döndü |

Hesap basit: `harcama ÷ işe dönen arama` = gerçek müşteri edinme maliyeti.
Bu sayı bir hurda alımından kazandığından düşükse sistem çalışıyor demektir.

Bana şunları ver, devamını ben hesaplayıp ayarları güncelleyeyim:
- Haftalık harcama
- Çağrı tıklaması sayısı
- Telefonuna gerçekten kaç arama geldi
- Kaç tanesi işe dönüştü

### Sonra ne olacak

1. Tıklama maliyeti makulse → Grup 2 anahtar kelimeleri ekle, bütçeyi artır
2. Yeterli dönüşüm birikince → **Hedef EBM**'ye geç, maliyet tavanını koy
3. Sistem kârlıysa → siteye yönlendiren ikinci kampanya (WhatsApp + form talepleri)
   Bu aşamada ölçüm kodunu aktif eder, çerez bildirimini eklerim.
