# Mühendislik Fakültesi Ders Programı Yönetim Sistemi

Bu proje, Mühendislik Fakültesi bölümleri için ders programı oluşturma, yönetme ve görüntüleme süreçlerini dijitalleştirmek amacıyla geliştirilmiştir. "Mühendislik Fakültesi Ders Programı Hazırlama ve Yönetim Sistemi" projesinin temel isterlerini (Use Case'leri) kapsamaktadır.

## 🚀 Projenin Amacı ve Özellikleri
Proje, Bölüm Yetkilileri ve Dekanlık makamı arasındaki ders planlama sürecini koordine etmeyi hedefler.

* **🔐 Rol Bazlı Giriş Sistemi:** Kullanıcılar (Bölüm Yetkilisi veya Dekan) e-posta ve şifreleri ile giriş yapar, sistem rolü otomatik tanır.
* **📊 Dinamik Dashboard:** Giriş yapan kullanıcının yetkisine göre (Bölüm bazlı veya Fakülte bazlı) özel istatistikler ve menüler sunulur.
* **📚 Ders Yönetimi:** Veritabanından çekilen ders listeleri dinamik olarak tablolanır.
* **⚙️ Otomatik Program Simülasyonu:** Algoritma tetiklenerek derslerin gün ve saatlere yerleştirildiği taslak program oluşturulur.
* **📡 RESTful API:** Frontend ve Backend tamamen ayrık yapıda olup, `Fetch API` ile JSON veri alışverişi yapar.

## 🛠 Kullanılan Teknolojiler

### Backend (Sunucu Tarafı)
* **Python 3.x:** Projenin ana geliştirme dili.
* **FastAPI:** Modern ve yüksek performanslı web framework'ü.
* **SQLAlchemy:** Veritabanı modellemesi ve ORM yapısı.
* **SQLite:** Hafif ve taşınabilir ilişkisel veritabanı.
* **Uvicorn:** ASGI sunucusu.

### Frontend (İstemci Tarafı)
* **HTML5 & CSS3:** Semantik yapı ve kullanıcı dostu arayüz tasarımı.
* **JavaScript (Vanilla JS):** DOM manipülasyonu ve asenkron API istekleri (AJAX/Fetch).
* **Assets Yapısı:** `css` ve `js` dosyaları modüler bir yapıda düzenlenmiştir.

## 📂 Dosya Yapısı

```text
okul-projesi/
├── backend/            # API ve Veritabanı Kodları
│   ├── main.py         # FastAPI uygulaması ve Endpoint'ler
│   └── okul.db         # SQLite veritabanı dosyası
│
├── frontend/           # Arayüz Kodları
│   ├── assets/         # Stil ve Script dosyaları
│   ├── index.html      # Giriş Ekranı
│   └── dashboard.html  # Yönetim Paneli
│
└── requirements.txt    # Proje bağımlılıkları


Kurulum ve Çalıştırma Adımları
Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz:
1-)Gerekli Kütüphanelerin Yüklenmesi: Terminali açın ve ana dizinde şu komutu çalıştırın:
pip install -r requirements.txt
2-)Sunucunun Başlatılması (Backend): Backend klasörüne girin ve sunucuyu ayağa kaldırın:
cd backend
3-)python -m uvicorn main:app --reload
Arayüzün Açılması (Frontend): frontend klasörü içindeki index.html dosyasına çift tıklayarak tarayıcınızda açın.
Hazırlayan sultan sena bilgen 
