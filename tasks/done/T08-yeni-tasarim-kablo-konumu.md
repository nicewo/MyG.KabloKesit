---
model: haiku
max_turns: 10
---
# Yeni tasarım: telefonda kablo çizimi sonucun sağında

Amaç: Telefonda kablo çizimi kartların altında kalmasın. Değerler denenmiştir, aynen uygula.

## Dosyalar
- web/tema.css: satır 43-50, `@media(max-width:860px){ .hero{min-height:0}...` bloğu
- web/yeni.html: `$('cable').classList.toggle('uzun'` satırı (grep)

## Yapılacak
1. Blok içindeki `#cab{top:calc(100% - 40px);...}` satırını sil, yerine şu üç satırı koy:
```
.hg.vk{min-height:calc(46vw + var(--s1));padding-bottom:0}.hg.vk>div{width:44vw}
body:not(.rez) .hero::before{background:linear-gradient(90deg,var(--hero) 40%,transparent 64%)}
#cab{top:-40px;right:calc(-14vw - var(--s2));width:64vw;height:auto}
```
2. Hemen alttaki `min-width:600px` satırında `calc(-18.75vw - var(--s4))` yerine `calc(-14vw - var(--s4))`.
3. yeni.html'de YALNIZ `#cable` için `.length>14` yerine `.length>10`. `#rbig` satırı 14 kalır.

Başka hiçbir şeye dokunma.

## Verify
`node tests/engine.js yeni.html`


## Result (2027-01-01 15:18, haiku)
Local build: 

STATUS: SUCCESS
Files changed: web/tema.css, web/yeni.html
Build/Test: `node tests/engine.js yeni.html` → "TEST TAMAM" (exit OK). Browser/visual check not run (donanimda dogrulanmadi / görsel doğrulanmadı).
Remaining: none. Notes: in tema.css the `#cab{top:calc(100% - 40px)…}` line was replaced by the three specified lines, and the `min-width:600px` line now uses `calc(-14vw - var(--s4))`. In yeni.html only the `#cable` toggle changed from `.length>14` to `.length>10`; `#rbig` is untouched.
STATUS: SUCCESS
Files changed: web/tema.css, web/yeni.html
Build/Test: node tests/engine.js yeni.html → TEST TAMAM
Remaining: none
