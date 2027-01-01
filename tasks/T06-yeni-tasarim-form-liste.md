---
model: sonnet
max_turns: 25
---
# Yeni tasarım: formlar, tablolar, sayı tuşları (5/5)

Amaç: Sayfanın alt kısmı yeni üst bölümle aynı dili konuşsun. Burada cam efekti YOK, okunurluk önde.

## Dosyalar
- web/tema.css: `fieldset .g label .seg .btn .pri .why table .list .it .bar #pad .pk`
- web/yeni.html: yalnız sınıf eklemek gerekirse; HTML gövdesi satır 1'den `<script>`e kadar
- README.md: bir satır
- web/index.html'e DOKUNMA

## Yapılacak
- Her fieldset düz kart: zemin `--field`, köşe 16px, içi 16px, kartlar arası 16px. İçindeki input zemini `--bg`.
- Input ve select: yükseklik 48px, köşe 8px, yazı 16px, etiket 12px gri.
- `.seg`: 48px, seçili düğme mavi. `.pri` ana düğme 56px, ekranda tek baskın düğme.
- `#bars`, karşılaştırma tabloları, liste: satır 48px, sayılar sağa yaslı ve `tabular-nums`; seçili satır mavi, sınırı geçen `--err`.
- `#pad` ve `.bar`: koyu opak zemin, tuş 48px, aralık 8px, üst köşeler 16px. Yatay ekran kuralı (`max-height:480px`) korunur, tuşlar orada 40px kalabilir.
- Açık ve koyu temada yazı kontrastı en az 4,5:1; düşük kalan renk değişkenini düzelt.
- tema.css'te kalan 8'in katı olmayan padding/margin/gap değerlerini ve 4 yazı boyutu dışındaki font-size'ları `grep` ile bul, düzelt.
- README'ye ekle: `web/yeni.html` yeni tasarım denemesidir, yayındaki ekran `index.html`.

## Kabul
- 360px'te taşma yok; sayı tuşu açıkken odaklı alan görünür kalır.
- Yazdırılan tüm değer ve uyarı metinleri eskisiyle aynı.

## Verify
`node tests/engine.js`
`node tests/engine.js yeni.html`
