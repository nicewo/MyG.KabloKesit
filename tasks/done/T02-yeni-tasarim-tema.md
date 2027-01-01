---
model: sonnet
max_turns: 25
---
# Yeni tasarım denemesi: tema dosyası (1/5)

Amaç: Yayındaki ekrana dokunmadan `web/yeni.html` deneme sayfasını ve tek tema dosyasını kurmak.

## Dosyalar
- web/index.html: 513 satır, DEĞİŞMEZ. CSS, 7 ayrı `<style>` bloğunda (satır 11-207).
- web/yeni.html, web/tema.css: yeni
- web/sw.js: 9 satır
- tests/engine.js: satır 1

## Yapılacak
- Kısa bir betikle index.html'i yeni.html'e kopyala; kopyadaki tüm `<style>` bloklarını sırası bozulmadan tema.css'e taşı, `<link>` ile bağla. Betiği repoda bırakma.
- yeni.html'e `<meta name="robots" content="noindex">` ekle. JS ve HTML id'leri aynı kalır.
- tema.css başına değişkenler: boşluk `--s1:8px --s2:16px --s3:24px --s4:32px`; yazı `--t1:48px --t2:24px --t3:16px --t4:12px`; renk mevcut `:root`'tan, hero `#15181c`, vurgu turuncu `#ff9147`, mavi `#5a9dff`, hata için ayrı kırmızı `--err:light-dark(#b3261e,#ff8a80)`.
- tema.css'te padding, margin, gap 8'in katı olsun (4 yalnız etiket-değer arasında). font-size yalnız 4 değişkenden. Etiket: 12px normal gri; değer: 16px 600 koyu; bölüm başlığı: 24px. Input yazısı 16px. Dokunma alanı en az 44px kalır.
- `.bad`, `td.no`, `#warn`, `aria-invalid` turuncu yerine `--err` kullanır.
- sw.js: navigate isteğinde önbelleğe `'./'` yerine yalnız yol `/` veya `/index.html` ise `'./'`, `/yeni` veya `/yeni.html` ise `'yeni.html'` yaz; ağ yoksa aynı anahtarı oku. F listesine `yeni.html` ve `tema.css` ekle, sürümü 1.3.0 yap.
- tests/engine.js: okunacak dosya `process.argv[2]||'index.html'` olsun.

## Kabul
- index.html'de fark yok. yeni.html'de `<style>` yok.

## Verify
`node tests/engine.js`
`node tests/engine.js yeni.html`


## Result (2027-01-01 15:10, sonnet)
Local build: 

Deneme sayfası `web/yeni.html` ve tek tema dosyası `web/tema.css` hazır; `web/index.html` değişmedi. Tarayıcıda görsel kontrol yapmadım.
- **Açık mavi ve turuncu:** `--blue` ve `--or` artık iki temada da `#5a9dff` ve `#ff9147`. Mavi dolgu üstündeki yazıyı koyu yaptım. Açık temada beyaz zemin üstündeki mavi yazının kontrastı düşük kalıyor.
- **Üst bölüm:** Hata kırmızısı koyu zeminde okunsun diye `.hero` her zaman koyu renk şemasında.
- **Boyutlar:** Yatay ekranda sayı tuşları 40px yerine 44px oldu. `theme-color` da `#15181c` yapıldı.
- **Geçici betik:** `C:\Users\myusu\AppData\Local\Temp\t02-split.js` repo dışında kaldı, silme komutu onay istediği için çalışmadı. Elle silebilirsiniz.
STATUS: SUCCESS
Files changed: web/yeni.html (yeni), web/tema.css (yeni), web/sw.js, tests/engine.js
Build/Test: `node tests/engine.js` → TEST TAMAM; `node tests/engine.js yeni.html` → TEST TAMAM
Remaining: görsel kontrol yapılmadı (donanimda dogrulanmadi); dar ekranda 48px büyük değer satır kırabilir; `yeni.html` içindeki JS'in `#rtips` uyarıları satır içi stille hâlâ `--or` (turuncu) kullanıyor, JS değiştirilmedi; açık temada mavi yazı kontrastı düşük; geçici betik Temp klasöründe duruyor
