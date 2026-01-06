# 💹 SelwFinans - PWA Finans Danışmanlığı Uygulaması

SelwFinans, kullanıcıların anlık döviz kurlarını takip edebileceği, farklı para birimleri arasında çapraz kur hesaplamaları yapabileceği modern ve mobil uyumlu bir **Progressive Web App (PWA)** uygulamasıdır.

## 🚀 Özellikler

-   **Anlık Veri:** [Exchangerate-API](https://www.exchangerate-api.com/) üzerinden v6 motoru ile gerçek zamanlı döviz kurları.
-   **Çapraz Kur Hesaplayıcı:** Sadece USD değil, herhangi iki para birimi arasında (Örn: EUR/TRY, GBP/JPY) anlık çeviri.
-   **PWA Desteği:** Uygulama olarak mobil cihazlara veya bilgisayara yüklenebilir, çevrimdışı önbellekleme desteği sunar.
-   **Dinamik Arama:** Canlı kurlar listesinde para birimi koduna göre anlık filtreleme.
-   **Responsive Tasarım:** Bootstrap 5 kullanılarak tüm ekran boyutlarına (Mobil, Tablet, Masaüstü) tam uyum.

## 🛠 Kullanılan Teknolojiler

-   **HTML5 & CSS3** (Özel modern temalar)
-   **JavaScript (ES6+)** (Asenkron API işlemleri)
-   **Bootstrap 5** (Arayüz bileşenleri)
-   **Service Workers & Manifest JSON** (PWA özellikleri için)
-   **Fetch API** (Veri çekme işlemleri)

## 📦 Kurulum ve Çalıştırma

1.  Bu depoyu bilgisayarınıza klonlayın:
    ```bash
    git clone [https://github.com/SeliwT/selw-finans.git](https://github.com/SeliwT/selw-finans.git)
    ```
2.  Proje klasörüne gidin:
    ```bash
    cd selw-finans
    ```
3.  Uygulamanın PWA ve API özelliklerinin düzgün çalışması için bir yerel sunucu (VS Code Live Server gibi) üzerinden açmanız önerilir.
4.  Tarayıcınızda `http://127.0.0.1:5500` (veya sunucu adresiniz) üzerinden uygulamayı görüntüleyin.

## 📱 PWA Kurulumu

-   **Masaüstü:** Chrome veya Edge tarayıcısında adres çubuğunun sağındaki "Yükle" ikonuna tıklayın.
-   **Mobil:** Tarayıcı seçeneklerinden "Ana Ekrana Ekle" butonuna dokunun.

## 🔑 API Hakkında

Bu proje **Exchangerate-API** v6 sürümünü kullanmaktadır. Ücretsiz kota aşımı durumunda `app.js` dosyasındaki `API_KEY` değişkenini kendi anahtarınızla güncelleyebilirsiniz.

## 📄 Lisans

Bu proje bir öğrenci projesi olup, eğitim amaçlı geliştirilmiştir. Yatırım tavsiyesi içermez.