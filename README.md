# MyG Kablo Kesit

Kablo kesiti, sigorta, PE, gerilim düşümü ve rezistans teli hesabı. Tek bir web uygulamasıdır; telefona ve bilgisayara tarayıcıdan yüklenir, sonra internetsiz çalışır.

- Uygulamanın tamamı `web/` klasöründedir, derleme gerekmez.
- Üstteki "Uygulamayı yükle" yazısı, uygulama yüklü değilse görünür (Chrome, Edge). iPhone'da Ana Ekrana Ekle yolunu gösterir.
- Kablo kesiti: ayrıntı kapalıyken varsayılan değerlerle, açıkken ayrıntıdaki değerlerle hesaplar.
- Üst özette gerilim düşümü sınırı değiştirilebilir (%1,5, %3, %5, %8 veya 0,5-20 arası başka bir değer); yükteki gerilim ve kablonun doluluğu görünür.
- Damar sıcaklığı (açık havada ve seçili döşemede; IEC 60287 yük oranı yaklaşımı, dış kılıf daha serindir) ve 20 °C damar direnci (IEC 60228 sınıf 2) tahmini olarak gösterilir.
- Rezistans (`#rezistans`): güç, akım veya dirençten tel boyu, ağırlığı ve sarım ölçüleri.
- Dokunmatik cihazda sayı alanları telefon klavyesini açmaz, uygulamanın kendi sayı tuşlarını kullanır.
- Görünüm `web/tema.css` içindedir. Değişirse `web/sw.js` içindeki sürümü ve iki dosyadaki `tema.css?v=` ekini birlikte artır.
- Test: `node tests/engine.js`
- Yayın: `main`'e her push'ta testler geçerse otomatik (GitHub Actions). Elle: `firebase deploy --only hosting`
- Yazı tipi veya simge değişirse `web/sw.js` içindeki sürümü artır. `index.html` değişikliği kendiliğinden güncellenir.

## Kaynaklar ve sınırlar

Akım değerleri IEC 60364-5-52'ye göre hazırlanmış EUPEN 0,6/1 kV teknik verisinden (2022). A1/A2 döşeme yoktur. Çevrim empedansı, kaçak akım koruması ve seçicilik hesaplanmaz. Sonuç ön boyutlandırmadır.

Rezistans teli verileri Kanthal malzeme tablolarından. Yüzey yükü sınırı 1000 °C dışında üretici değeri değil, uygulamanın temkinli yaklaşımıdır; tel sıcaklığı tahmindir.

Yazı tipi: Barlow, SIL Open Font License (`web/fonts/OFL.txt`).
