---
model: sonnet
max_turns: 20
---
# Yeni tasarım: cam kartlar ve ortam ışığı (3/5)

Amaç: Kablo ekranındaki panel cam kartlara dönsün, kartlar iletkenin renginden ışık alsın.

## Dosyalar
- web/tema.css: `.hero`, `#fig` ve panel kuralları
- web/yeni.html: `#fig` HTML'i; `paint()` içinde `document.body.classList.toggle('basit'` satırı
- web/index.html'e DOKUNMA

## Yapılacak
- tema.css'e `.cam` sınıfı: zemin `rgb(21 24 28 / .68)`, `backdrop-filter: blur(20px) saturate(1.4)`, 1px kenarlık `rgb(255 255 255 / .18)`, köşe 16px, içi 16px. `#fig` içindeki her değer ayrı `.cam` kart, aralık 8px.
- Cam kart kablo çiziminin üstüne binsin, yoksa bulanıklık görünmez: kartların en az üst sırası çizimle örtüşür.
- Ortam ışığı: `--isik` değişkeni. `paint()` body'ye `data-isik="cu"` veya `"al"` yazar (`st.mat`). Bakır `#ff9147`, alüminyum `#8fb8e8`. Hero arkasında çizimin bulunduğu sağ tarafta yumuşak radial-gradient, kart kenarlığında `color-mix` ile hafif aynı renk.
- Turuncu vurgu yalnız aktif sekme çizgisi ve ana düğmede. Hata rengi `--err` kalır ve kartta kenarlık da `--err` olur, ışık rengiyle karışmasın.
- Geri dönüşler: `backdrop-filter` desteklenmiyorsa, `prefers-reduced-transparency` ve `prefers-contrast: more` durumunda kart zemini opak `#20252b`.
- Aynı anda en çok 7 cam öğe. Sürekli çalışan animasyon ekleme.

## Kabul
- Kart yazıları en açık ışık noktasında bile en az 4,5:1 kontrast; oranı hesaplayıp raporla.
- Bakır/Alüminyum değişince ışık rengi değişir.

## Verify
`node tests/engine.js yeni.html`


## Result (2027-01-01 15:12, sonnet)
Local build: 

**Kontrast:** En kötü durum olarak kartın arkasını saf beyaz varsayıp hesapladım. Kart zemini yaklaşık `rgb(59 61 64)` çıkıyor:
| Yazı | Oran |
|---|---|
| Değer `#eef1f4` | 9,6:1 |
| Etiket `#c0c8d1` | 6,4:1 |
| Hata `#ff8a80` | 4,8:1 |
Opak yedek zeminde (`#20252b`) oranlar daha yüksek.
**Kararlar:**
- `backdrop-filter` zincirine `brightness(.55)` ekledim. Görevde yoktu, ama onsuz hata yazısı parlak çizim üstünde 4,5:1'in altında kalıyordu (alüminyumda yaklaşık 2,9:1).
- Kartlar hero'ya 96px biniyor. Hero'nun altında kalan kartlar açık temada okunsun diye arkalarına koyu bant koydum.
- Turuncu yalnız aktif sekme çizgisinde ve `.pri` düğmelerinde kaldı. "Neden bu kesit" çubuk vurgusunu maviye çevirdim.
STATUS: SUCCESS
Files changed: web/tema.css, web/yeni.html
Build/Test: `node tests/engine.js yeni.html` → TEST TAMAM
Remaining: Görsel görünüm (bindirme, bulanıklık, ışık rengi, mobil) tarayıcıda doğrulanmadı. `web/sw.js` önbellek sürümünü değiştirmedim; yüklü PWA eski `tema.css`'i gösterirse sürümü artırmak gerekebilir.
