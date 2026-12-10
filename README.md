# Günlük Hedef — Kişisel Görev ve Hedef Takip Sitesi

**Hazırlayan:** Yasin Uzun (241130012)  
**Ders:** Web Programlama Dönem Sonu Projesi  
**Canlı Site:** https://justyasinnn.github.io/gunluk-hedef/

## Proje Amacı
Günlük görev ve hedefleri kategorilere göre (Ders, Kişisel, Sağlık) yönetmek, arama ve filtreleme yapmak, tamamlanan görevleri arşivlemek, tahmini odak süresi hesaplamak ve verileri tarayıcıda (`localStorage`) saklamak amacıyla geliştirilmiş çok sayfalı ve mobil uyumlu web uygulamasıdır.

## Kullanılan Teknolojiler
- HTML5 (Semantik etiketler: `header`, `nav`, `main`, `section`, `footer`)
- CSS3 (CSS değişkenleri, Flexbox, Grid, koyu/açık tema ve `@media` responsive kuralları)
- JavaScript (ES6+, dizi/nesne veri yapısı, DOM olayları, `localStorage` ve form doğrulama)

## Sayfa Yapısı
- `index.html`: Görev ekleme, kategori filtreleme, arama, tamamlama/silme ve genel ilerleme özeti
- `tamamlananlar.html`: Tamamlanan görevleri listeleme, geri alma ve temizleme
- `istatistik.html`: Kategori dağılımı ve tahmini odak süresi hesaplayıcı
- `hakkinda.html`: Proje açıklaması, özellikler ve geliştirici bilgileri
- `iletisim.html`: JavaScript doğrulamalı geri bildirim formu

## Ekran Görüntüleri
![Masaüstü Görünümü](images/proje1.png)
![Mobil Görünümü](images/proje2.png)

## Kısa Vaka Çalışması (Ne İstedim, Hangi Zorlukla Karşılaştım, Nasıl Çözdüm)
- **Ne yapmak istedim:** Birden fazla sayfaya bölünmüş, verileri sayfa yenilenince koruyan ve mobil cihazlarda rahat kullanılan bir hedef takip sitesi oluşturmak istedim.
- **Karşılaşılan zorluk:** Farklı sayfalarda ortak JavaScript dosyasını çalıştırırken o sayfada bulunmayan DOM elemanlarına erişimden kaynaklı hatalar ve mobil ekranda üst menü/form taşmaları yaşanabildi.
- **Çözüm:** DOM elemanlarını `if` kontrolleriyle güvenli biçimde yakaladım ve `@media (max-width: 740px)` kuralıyla düzeni dikey akışa aldım.