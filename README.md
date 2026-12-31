# Baran Koç — Yazılım Geliştirici Portfolyosu

Saf statik **HTML / CSS / JavaScript** portfolyo sitesi. Sunucu, PHP, MySQL veya XAMPP gerektirmez; bilgisayarın kapalıyken bile **7/24 ücretsiz** yayında kalır.

## İçerik
- **A.D.S.A.S. Core** — Sürü İHA Dağıtık Haberleşme Mimarisi *(4 İHA mesh & yeniden görev dağıtım simülasyonu)*
- **TEKNOFEST İHA Platformu** — Telemetri Haberleşme Mimarisi *(433/915 MHz; simülasyon ve kısa menzil doğrulama testleri, MAVLink seq boşluklarından paket kaybı analizi)*
- **Yüksek İrtifa Roket Sistemi (A3)** — Yer İstasyonu Veri Linki *(15.000 ft, 10 Hz STM32 → RF → Python ayrıştırıcı simüle telemetri önizlemesi)*
- **SITL Otonom Uçuş ve Dağıtık Haberleşme Ortamı** *(Ubuntu, ROS 2/DDS, ArduPilot SITL, yapay gecikme/kayıp testi)*
- **Kurumsal Ağ Topolojisi ve Güvenlik Segmentasyonu** *(3 departman VLAN, Inter-VLAN Routing, OSPF, ACL engeli, Wireshark)*
- Hakkımda, deneyim (`Portisan İskele Fabrikası`), eğitim (`Burdur Mehmet Akif Ersoy Üniversitesi`), sertifikalar, teknik yetenekler ve iletişim.

## Ücretsiz 7/24 Yayına Alma (Domain Almadan)

### Seçenek 1: GitHub Pages *(LinkedIn için en önerilen)*
1. GitHub'da **`baran1515.github.io`** adında **Public** yeni bir repo oluştur (veya herhangi bir isimle örn. `portfolio`).
2. Bu klasördeki **tüm dosya ve klasörleri** (`index.html`, `404.html`, `assets/`, `README.md`) repoya yükle.
3. Repo → **Settings** → **Pages** → **Build and deployment** bölümünde `Branch: main` ve `/ (root)` seçip **Save** de.
4. ~1 dakika içinde siten **`https://baran1515.github.io/`** adresinde 7/24 açılır!

### Seçenek 2: Netlify Drop *(1 dakikada sürükle-bırak)*
1. https://app.netlify.com/drop adresine gir.
2. `baran-koc-portfolio` klasörünü doğrudan tarayıcıya sürükleyip bırak.
3. Anında ücretsiz `https://....netlify.app` linki oluşur.

### Seçenek 3: Cloudflare Pages
1. GitHub reponu Cloudflare Pages'e bağla (`Framework preset: None`, `Build command: boş`, `Output directory: .`).
2. Her `git push` sonrası otomatik güncellenir, `https://....pages.dev` linki verir.

## LinkedIn'e Ekleme
- Profil → **İletişim Bilgileri** → **Web Sitesi** kısmına linki ekle.
- Profil → **Öne Çıkanlar (Featured)** → **Bağlantı Ekle** ile en üste sabitle.

> **Not:** GitHub bağlantısı `https://github.com/baran1515` olarak ayarlandı ve doğrulandı (HTTP 200). Canlı linkin belli olunca `index.html` içindeki `og:image` satırını tam `https://...` URL yaparsan LinkedIn'de kapak görseli de kesin görünür.
