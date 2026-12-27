# MyG Kablo Kesit

Kablo kesiti, sigorta, PE ve gerilim düşümü hesabı. Tek bir web uygulamasıdır; telefona ve bilgisayara tarayıcıdan yüklenir, sonra internetsiz çalışır.

- Uygulamanın tamamı `web/` klasöründedir, derleme gerekmez.
- Üstteki "Uygulamayı yükle" yazısı, uygulama yüklü değilse görünür (Chrome, Edge). iPhone'da Ana Ekrana Ekle yolunu gösterir.
- İlk ekran basittir: gerilim, güç veya akım, metraj. Kalan ayarlar `#ayrintili` ekranındadır; basit ekran onları standart kabulle hesaplar.
- Test: `node tests/engine.js`
- Yayın: `firebase deploy --only hosting`
- Yazı tipi veya simge değişirse `web/sw.js` içindeki sürümü artır. `index.html` değişikliği kendiliğinden güncellenir.

## Kaynaklar ve sınırlar

Akım değerleri IEC 60364-5-52'ye göre hazırlanmış EUPEN 0,6/1 kV teknik verisinden (2022). A1/A2 döşeme yoktur. Çevrim empedansı, kaçak akım koruması ve seçicilik hesaplanmaz. Sonuç ön boyutlandırmadır.

Yazı tipi: Barlow, SIL Open Font License (`web/fonts/OFL.txt`).
