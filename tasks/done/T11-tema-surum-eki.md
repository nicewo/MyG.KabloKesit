---
model: haiku
max_turns: 10
---
# Görünüm dosyası önbellekte eski kalmasın

Amaç: Eski önbellekli telefonlarda yeni sayfa ilk açılışta doğru CSS ile gelsin.

## Dosyalar
- web/index.html: `<link ... href="tema.css">` satırı
- web/sw.js: satır 2-3
- README.md: `web/tema.css` geçen satır
- tasks/ek/uygula.js: silinecek

## Yapılacak
1. index.html'de `href="tema.css"` yerine `href="tema.css?v=1.4.1"`.
2. sw.js'te F listesindeki `'tema.css'` yerine `'tema.css?v=1.4.1'`, sürüm `kablo-kesit-1.4.1`.
3. README satırı: "Görünüm `web/tema.css` içindedir. Değişirse `web/sw.js` içindeki sürümü ve iki dosyadaki `tema.css?v=` ekini birlikte artır."
4. tasks/ek/uygula.js dosyasını sil.

Başka hiçbir şeye dokunma.

## Verify
`node tests/engine.js`
`node --check web/sw.js`


## Result (2027-01-01 16:00, sonnet)
Local build: 

STATUS: SUCCESS
Files changed: web/index.html, web/sw.js, README.md, tasks/ek/uygula.js (silindi)
Build/Test: `node tests/engine.js` → "TEST TAMAM"; `node --check web/sw.js` → hatasız
Remaining: none
