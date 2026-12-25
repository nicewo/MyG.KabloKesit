# MyG Kablo Kesit

Kablo kesiti, sigorta, PE ve gerilim düşümü hesabı. İnternetsiz çalışır.

| Sürüm | Klasör | Açıklama |
|---|---|---|
| Web (PWA) | `web/` | Uygulamanın tamamı. Derleme gerektirmez, tarayıcıdan kurulabilir. |
| Android APK | `android/` | `web/` klasörünü WebView ile açar. Android 7+, internet izni yok. |
| Windows EXE | `windows/` | `web/` klasörünü WebView2 ile açar. Tek dosya, .NET kurulumu gerekmez. |

Hesap veya görünüm yalnız `web/index.html` içinde değişir; üç sürüm de onu kullanır.

## Derleme (depo kökünde)

    node tests/engine.js
    dotnet publish windows -c Release -o cikti
    cd android; ./gradlew assembleRelease

APK imzası için `MYG_KEYSTORE_FILE` ve `MYG_KEYSTORE_PASSWORD` ortam değişkenleri gerekir. İmza dosyası depoda yoktur. Kaybolursa kurulu uygulama güncellenemez.

Yeni sürümde `versionCode`/`versionName` (`android/app/build.gradle.kts`), `Version` (`windows/MyG.KabloKesit.csproj`) ve `web/sw.js` içindeki sürüm artırılır.

## Kaynaklar ve sınırlar

Akım değerleri IEC 60364-5-52'ye göre hazırlanmış EUPEN 0,6/1 kV teknik verisinden (2022). A1/A2 döşeme yoktur. Çevrim empedansı, kaçak akım koruması ve seçicilik hesaplanmaz. Sonuç ön boyutlandırmadır.

Yazı tipi: Barlow, SIL Open Font License (`web/fonts/OFL.txt`).
