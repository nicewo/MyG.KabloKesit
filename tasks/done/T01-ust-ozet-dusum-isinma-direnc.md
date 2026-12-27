model: sonnet
max_turns: 40
# T01 Üst özet: düşüm sınırını oradan değiştir, kablo ısınması ve direnci göster

Dosyalar: `web/index.html` (tek dosya uygulama), `tests/engine.js`, `README.md`. Ekranın üstündeki koyu alanda `#fig` içinde bugün dört değer var: yük akımı, koruma/termik, kablo taşır, gerilim düşümü. Kullanıcı düşüm sınırını oradan değiştirebilmek, yanında da kablonun açık havada beklenen ısınmasını ve tahmini direncini görmek istiyor. Hem basit hem ayrıntılı ekranda çalışacak.

## 1. Düşüm sınırı üstten değişsin
- "Gerilim düşümü" kutusunda hesaplanan düşüm büyük yazar, altında dokunulabilir sınır seçimi durur: "Sınır %3". Seçenekler %1,5, %3, %5, %8 ve "Başka..." (0,5 ile 20 arası, virgüllü sayı; örn. %2, %4).
- Seçim değişince kesit hemen yeniden hesaplanır. Düşüm sınırı aşıyorsa kutu `.bad` rengiyle belli olur.
- Aynı `st.lim` kullanılır; ayrıntıdaki `#lim` ile iki yönlü eşleşir ve özel değeri de gösterir (`select` içinde o değer yoksa boş kalmasın).
- DİKKAT: ayrıntı kapalıyken `render()` `st=basic()` ile varsayılanları koyuyor, yani `lim` ezilir. Kullanıcının üstten seçtiği sınır basit ekranda da geçerli kalmalı. Bunun için ayrı bir işaret tut (örn. `st.limU`); `st.touched` işaretini bu yüzden 1 yapma. Yük tipi veya sistem değişince ve "Ayrıntıyı varsayılana döndür"de işaret silinir, sınır yine varsayılana döner (motor %3, tek faz priz/aydınlatma %1,5). Eski `localStorage` kayıtları ve kayıtlı devreler bozulmadan açılır.
- `#fig` her `paint()`te `innerHTML` ile yenileniyor. Seçim kontrolünü bunun dışında kalıcı tut ya da odağı koru; yazarken/seçerken odak kaybolmasın. "Başka..." alanı dokunmatikte uygulamanın kendi sayı tuşlarıyla (`#pad`) çalışsın; o kod yalnız form alanlarına bağlıysa uygun şekilde genişlet.
- `#asm` yazısındaki "düşüm en çok" ve ipuçlarındaki "düşüm sınırına ... m'de ulaşılır" seçilen sınırı göstermeli.

## 2. Isınma kutusu
Motor (`/*ENGINE*/ ... /*END*/`) içine saf fonksiyon ekle; DOM'a dokunmasın.
- Damar sıcaklığı: `θ = Ta + (Tmax − Ta) × (Ib / Iz)²`. Tmax: PVC 70, XLPE 90. Ib rezervsiz gerçek akım (`o.Ib`), Iz düzeltilmiş taşıma akımı, paralel hat varsa toplam.
- Açık hava: E tablosu (döşeme F ise F tablosu), tek devre (grup katsayısı 1), aynı kesit/iletken/yalıtım/damar sayısı, `KA` sıcaklık katsayısı, aynı harmonik katsayısı ve aynı paralel sayısı. Ta = ortam sıcaklığı. Toprak altı döşemede girilen değer toprak sıcaklığıdır, bu yüzden açık hava için 40 °C al ve bunu yaz.
- Seçili döşeme: satırın kendi `iz` değeri ve `st.T` ile.
- Kutu: başlık "Damar ısısı, açık havada", büyük değer "≈ 57 °C", altında "+17 °C ısınma" ve "Bu döşemede ≈ 66 °C". İkisini birlikte göstermek şart: kablo kanaldaysa yalnız açık hava değeri yanıltır.
- Ib > Iz ise formül güvenilir değildir; sayı yerine "70 °C üstü" (XLPE'de 90) yaz ve `.bad` renginde göster.

## 3. Direnç kutusu
- IEC 60228 sınıf 2, 20 °C'de en yüksek DC direnç, Ω/km:
  Cu 1.5:12.1, 2.5:7.41, 4:4.61, 6:3.08, 10:1.83, 16:1.15, 25:0.727, 35:0.524, 50:0.387, 70:0.268, 95:0.193, 120:0.153, 150:0.124, 185:0.0991, 240:0.0754, 300:0.0601
  Al 16:1.91, 25:1.20, 35:0.868, 50:0.641, 70:0.443, 95:0.320, 120:0.253, 150:0.206, 185:0.164, 240:0.125, 300:0.100
- Kutu: başlık "Damar direnci, 20 °C", büyük değer tek damarın girilen boydaki direnci, altında "Uçta iki damar birleşik: ... Ω" (iki katı). Teknisyen kablo ucunu kısa devre edip ohmmetreyle ölçünce bu değeri bulur; böylece kabloyu ve ekleri kontrol eder.
- 1 Ω altını mΩ yaz (örn. 110 mΩ). Paralel hatta değer tek kablo içindir; "her kabloda" yaz.
- İpuçlarına (`#tips`) iki kısa madde: (a) çalışma sıcaklığındaki direnç, `R20 × (1 + α(θ−20))`, α Cu 0,00393, Al 0,00403, θ seçili döşemedeki damar sıcaklığı (güvenilir değilse Tmax); (b) çok telli esnek kabloda (H07V-K) ölçüm %10 kadar yüksek çıkabilir; 100 mΩ altını sıradan ölçü aleti doğru ölçmez.
- Kesit ve düşüm hesabındaki 0,0225 / 0,036 değerleri DEĞİŞMEZ. Onlar sıcak kablo için, temkinlidir.

## 4. Küçük ekler
- "Kablo taşır Iz" altında doluluk: "%78 dolu" (Ib/Iz).
- Düşüm kutusunda yükteki gerilim: "yükte 392 V".
- Hesap hatası (`fail`) olunca eski sıcaklık, direnç ve yükteki gerilim ekranda kalmaz; sınır seçimi kullanılabilir kalır.

## Görünüm
- Altı kutu: geniş ekranda 3x2, 700 px altında 2x3. Mevcut yazı tipi, renk ve sade stil korunur; kart, gölge, ikon ekleme. Alt satırlar 14 px, `#c0c8d1`.
- 360 px genişlikte taşma ya da kesilen yazı olmasın. Dokunma alanı en az 44 px. Klavye ve ekran okuyucu için sınır seçiminin etiketi olsun.
- `.fig` sınıfını rezistans ekranındaki `#rfig` de kullanıyor; onun dört kutulu düzeni değişmesin.
- Sıcaklık ve direnç tahmindir: "≈" kullan. `.note` kaynak yazısına bir cümle ekle: sıcaklık IEC 60287'deki yük oranı yaklaşımından, damar içindir (dış kılıf daha serindir); direnç IEC 60228 sınıf 2.
- README'ye aynı bilgiyi 2 maddeyle ekle. Commit ve belgelerde yapay zekâ adı geçmesin.

## Test
`tests/engine.js` içine ekle (mevcut `b` girdisi: 22 kW, 400 V, 60 m, E, 3 devre, 40 °C, PVC, Cu → 10 mm²):
- açık hava damar sıcaklığı 57,4 °C (±0,3), seçili döşemede 65,8 °C (±0,3)
- tek damar R20 0,1098 Ω (±0,0002), iki damar 0,2196 Ω
- Ib > Iz iken "sınır üstü" dönmesi
- `lim` 2 verilince düşüm %2'yi geçmeyen kesit seçilmesi ve kesitin 10 mm²'den büyük olması
Mevcut testlerin hepsi geçmeye devam eder.

## Verify
node tests/engine.js


## Result (2026-12-27 23:28, sonnet)
Local build: 

STATUS: SUCCESS
Files changed: web/index.html, tests/engine.js, README.md
Build/Test: `node tests/engine.js` geçti (TEST TAMAM); `index.html` içindeki JavaScript sözdizimi kontrolü geçti
Remaining: Tarayıcıda denenmedi; 360 px görünüm, sınır seçiminde odak ve dokunmatik sayı tuşları elle kontrol edilmeli
