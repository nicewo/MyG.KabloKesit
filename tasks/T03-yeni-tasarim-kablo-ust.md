---
model: sonnet
max_turns: 25
---
# Yeni tasarım: kablo ekranının üstü (2/5)

Amaç: Kesit sonucu ekranın tek baskın bilgisi olsun, kablo çizimi kenardan kenara arka planı doldursun.

## Dosyalar
- web/yeni.html: `<header class="hero">` bloğu; `paint()` içinde `cable`, `why`, `vIb` yazan satırlar (grep); `draw()` çizimi `#cab` içine yapar
- web/tema.css: `.hero .hg .big #why #cab .fig #fig` kuralları
- web/index.html'e DOKUNMA

## Yapılacak
- Hero telefonda en az 64svh, masaüstünde (861px+) en az 480px. `#cab` mutlak konumlu arka plan: sağa yaslı, yüksekliği hero'dan büyük (yaklaşık %120), sağdan taşıp kesilir, yazının altında kalır, tıklama almaz.
- Yazının okunması için soldan sağa koyu degrade perde: solda %92 opak, sağda saydam.
- Sol üstte sırayla: 12px etiket "Gereken kablo", 48px kesit sonucu (`#cable`), 16px `#why`. Ekranda 48px başka hiçbir şey yok.
- Uzun sonuç, örn. `2 × [3×(1×240) + 120] mm²`, 360px'te taşmasın: metin 14 karakteri geçince `.uzun` sınıfı ver, 24px olsun. `#cable` HTML'i `<small>` içerebilir, uzunluğu textContent ile ölç.
- `#fig` altı değeri hero'nun altında, 32px yukarı binen yuvarlak köşeli (24px) tek panelde topla. Telefonda 2 sütun, geniş ekranda 3. Düşüm sınırı seçimi (`#qlim`, `#qlv`) çalışmaya devam eder.
- `.basit #cab` ve `#coil` max-height kuralları `#cab` için kaldırılır.
- Rezistans ekranı (`.vr`) bu görevde bozulmasın; kurallar `.vk` ile sınırlı kalsın.

## Kabul
- 360px'te yatay kaydırma yok, yazı çizimin üstünde okunur.
- Yalnız tema.css değişkenleri kullanılır, satır içi stil yok.

## Verify
`node tests/engine.js yeni.html`
