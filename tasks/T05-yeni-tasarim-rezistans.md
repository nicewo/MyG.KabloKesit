---
model: sonnet
max_turns: 25
---
# Yeni tasarım: rezistans ekranı (4/5)

Amaç: Rezistans ekranı kablo ekranıyla aynı düzene geçsin.

## Dosyalar
- web/yeni.html: hero içindeki `.hg.vr`, `#rfig`, `<main class="w vr">`; `coil()` ve `rpaint()` fonksiyonları (grep)
- web/tema.css: T03-T04 ile gelen `.hero`, `.cam`, `--isik` kuralları; `.dl`, `#rrows`
- web/index.html'e DOKUNMA

## Yapılacak
- `#coil` çizimi hero'da kenardan kenara arka plan olur; kablo ekranındaki perde ve yerleşim kuralları ortak sınıfla paylaşılır, kopyalanmaz.
- Üstte 12px etiket "Gereken tel", 48px `#rbig`, 16px `#rwhy`. 14 karakteri geçen sonuç `.uzun` (24px).
- `#rfig` içindeki dört değer `.cam` kart, telefonda 2x2, geniş ekranda 4x1, aralık 8px.
- Işık rengi tel sıcaklığından gelir; `coil()` ile aynı eşikler: `o.Te>1050` `#ffb35c`, `>800` `#ff8a3d`, altı `#e0602e`. `rpaint()` body'ye `data-isik` yazar. Sekme değişince doğru ekranın ışığı geçerli olur. Hesap hatasında ışık nötr gri.
- `#rdl` sarım ölçüleri: etiket 12px gri, değer 16px 600, satır aralığı 16px.
- "Bu rezistansın kablosunu hesapla" ana düğme, "Sonucu kopyala" ikincil kalır.

## Kabul
- `#kablo` ve `#rezistans` arasında geçişte iki ekran da doğru, 360px'te yatay kaydırma yok.
- Hata durumunda eski değerler ekranda kalmaz.

## Verify
`node tests/engine.js yeni.html`
