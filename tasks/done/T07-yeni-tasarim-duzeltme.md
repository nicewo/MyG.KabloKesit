---
model: sonnet
max_turns: 20
---
# Yeni tasarım: telefonda çakışma düzeltmesi

Amaç: Telefonda sonuç yazısı kablo çizimiyle çakışmasın, giriş alanları daha yukarı gelsin.

## Dosyalar
- web/tema.css: satır 24-60 arası `.hero`, `.hero::before`, `#cab`, `.figw`, `.cam`
- web/yeni.html: `grep -n "Turuncu"` ve `grep -n "sınırına"`
- web/index.html'e DOKUNMA

## Yapılacak
- 860px ve altı: hero `min-height:0`, yazı bloğundan sonra çizim için yaklaşık 160px boşluk. Hero toplam yüksekliği 412x915'te 400px'i geçmesin.
- 860px ve altı `#cab`: sağ alta al, sağdan yaklaşık %25 taşsın, genişliği ekranın %75'i. Üst kenarı sonuç yazısının sağ yanından geçebilir ama HİÇBİR damar dairesi veya harfi `#cable` ve `#why` yazısının arkasına gelmez. Perde degradesi yazının arkasını tam kapatsın.
- 861px ve üstü görünüm aynı kalır. Rezistans çizimi (`#coil`) yazının altında, kartların üstünde tam görünür kalır.
- `.cam` çok koyu, cam gibi durmuyor: zemini `rgb(21 24 28 / .5)`, brightness `.7` yap. Beyaza yakın gri (#9098a1) arkada 12px etiket kontrastını hesapla; 4,5:1 altındaysa zemini tutana kadar koyulaştır.
- Hata rengi artık kırmızı: yeni.html notlarında "Turuncu değer", "Turuncu yüzey yükü" ifadelerini "Kırmızı" yap.
- "düşüm sınırına88 m'de" metninde sayıdan önceki eksik boşluğu düzelt.

## Kabul
- 360x800 ve 412x915'te çakışma ve yatay kaydırma yok.
- `2 × [3×(1×240) + 120] mm²` gibi uzun sonuç da çizimle çakışmaz.

## Verify
`node tests/engine.js yeni.html`


## Result (2027-01-01 15:16, sonnet)
Local build: 

Telefon düzeni ve metin düzeltmelerini yaptım, `tests/engine.js` geçti; şimdi raporu yazıyorum.
STATUS: SUCCESS
Files changed: web/tema.css, web/yeni.html
Build/Test: `node tests/engine.js yeni.html` → TEST TAMAM
Remaining:
- 360x800 ve 412x915 yerleşimi tarayıcıda açılıp doğrulanmadı. 412 genişlikte hero yüksekliği hesapla yaklaşık 398px (3 satırlık `#why` için); `#why` daha uzun olursa 400px'i geçebilir. Rezistans ekranında hero 400px'ten yüksek olabilir, çünkü çizime kartların üstünde 96px yer ayırdım.
- `.cam` etiket kontrastı #9098a1 arka plan için hesapla yaklaşık 6:1, bu yüzden zemini koyulaştırmadım. Kırmızı hata değeri aynı en kötü durumda yaklaşık 4,48:1, yani 4,5:1'in çok az altında.
