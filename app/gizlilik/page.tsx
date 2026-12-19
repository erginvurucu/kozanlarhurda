import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { YasalMetin, Bolum } from "@/components/YasalMetin";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "Kişisel verilerinizi nasıl topladığımız, kullandığımız ve koruduğumuza dair gizlilik politikamız.",
  alternates: { canonical: "/gizlilik" },
};

export default function GizlilikSayfasi() {
  return (
    <YasalMetin baslik="Gizlilik Politikası" guncelleme="2026-12-19">
      <Bolum baslik="Hangi bilgileri topluyoruz?">
        <p>
          Yalnızca talep formu aracılığıyla bize kendi isteğinizle ilettiğiniz
          bilgileri topluyoruz: adınız, telefon numaranız, bölgeniz, hurda türü
          ve varsa gönderdiğiniz fotoğraflar ile notlar.
        </p>
      </Bolum>

      <Bolum baslik="Bu bilgileri ne için kullanıyoruz?">
        <p>
          Sizi arayıp fiyat verebilmek ve randevu planlayabilmek için. Başka
          hiçbir amaçla kullanmıyoruz.
        </p>
      </Bolum>

      <Bolum baslik="Kimlerle paylaşıyoruz?">
        <p>
          Talebinizi karşılayabilmek için bölgenizdeki anlaşmalı hurda alım
          firmasıyla paylaşıyoruz. Bunun dışında hiçbir üçüncü tarafla
          paylaşmıyor, verilerinizi satmıyoruz. Ayrıntı için{" "}
          <Link href="/kvkk" className="font-medium underline">
            Aydınlatma Metni
          </Link>
          &apos;ne bakabilirsiniz.
        </p>
      </Bolum>

      <Bolum baslik="Çerezler" id="cerezler">
        <p>
          Çerezleri iki başlıkta topluyoruz.
        </p>
        <p>
          <strong>Zorunlu çerezler.</strong> Sitenin çalışması için gereklidir;
          tercihlerinizi (örneğin bu sayfadaki çerez kararınızı) hatırlamak
          dışında bir iş yapmazlar, kimliğinizi tespit etmeye yönelik veri
          toplamazlar. Bunlar için onay gerekmez.
        </p>
        <p>
          <strong>Reklam çerezleri.</strong> Google Ads üzerinden reklam
          verdiğimizde, reklamların işe yarayıp yaramadığını ölçmek için
          kullanılır: reklama
          tıklayıp bize ulaşan ziyaretçi sayısını görürüz. Bu çerezler{" "}
          <strong>yalnızca siz açıkça onay verirseniz</strong> yerleştirilir.
          Onay vermezseniz hiçbir Google kaynağı sayfaya yüklenmez.
        </p>
        <p>
          Kararınızı dilediğiniz zaman değiştirebilirsiniz: sayfanın en altındaki{" "}
          <strong>Çerez Tercihleri</strong> bağlantısına tıklamanız yeterli.
          Onayınızı geri çektiğinizde daha önce bırakılmış reklam çerezleri
          tarayıcınızdan silinir.
        </p>
        <p>
          Reklam çerezlerini onaylamamanız sitenin hiçbir özelliğini
          kısıtlamaz; form, telefon ve WhatsApp aynı şekilde çalışır.
        </p>
      </Bolum>

      <Bolum baslik="Verilerinizin güvenliği">
        <p>
          Form gönderimleri şifreli bağlantı (HTTPS) üzerinden iletilir.
          Verileriniz talebiniz sonuçlandıktan sonra en fazla 12 ay saklanır.
        </p>
      </Bolum>

      <Bolum baslik="İletişim">
        <p>
          Gizlilikle ilgili her türlü soru ve talebiniz için:{" "}
          <a href={`mailto:${site.email}`} className="font-medium underline">
            {site.email}
          </a>
        </p>
      </Bolum>
    </YasalMetin>
  );
}
