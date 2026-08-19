# TASKFLOW - Proje Tanitim Dokumani

## 1. Projenin Amaci

TASKFLOW, bir yazilim ekibinin gunluk is akisini duzenlemek icin
gelistirilmis bir Gorev ve Proje Yonetim Sistemi API'sidir. Proje,
Node.js ve Express.js kullanilarak tamamen REST API mantigina uygun
sekilde tasarlanmistir. Amac; gorevlerin olusturulmasi, calisanlara
atanmasi, durumlarinin takip edilmesi ve raporlanmasi surecini tek bir
sistem uzerinden yonetebilmektir.

## 2. Senaryo

Bir yazilim sirketi, ekip icindeki gorevleri ve calisanlarin
sorumluluklarini takip etmek istemektedir. Her gorevin bir basligi,
aciklamasi, oncelik seviyesi, durumu ve atandigi kisi bilgisi vardir.
Yoneticiler yeni gorev olusturabilmeli, mevcut gorevleri
guncelleyebilmeli, tamamlanan ve bekleyen gorevleri gorebilmeli ve
gerektiginde gorevleri filtreleyip arayabilmelidir. TASKFLOW bu
ihtiyaclarin tamamini karsilayan bir arka uc (backend) servisidir.

## 3. Sistemin Temel Ozellikleri

- **Gorev Ekleme:** Yeni gorevler olusturulabilir (POST /tasks).
- **Gorev Listeleme:** Tum gorevler goruntulenebilir (GET /tasks).
- **Gorev Detayi:** Belirli bir gorevin bilgileri getirilebilir
  (GET /tasks/:id).
- **Gorev Guncelleme:** Var olan bir gorev degistirilebilir
  (PUT /tasks/:id).
- **Gorev Silme:** Bir gorev sistemden kaldirilabilir
  (DELETE /tasks/:id).
- **Filtreleme ve Arama:** Gorevler durum, oncelik ve atanan kisiye gore
  filtrelenebilir; baslik icinde arama yapilabilir.
- **Sayfalama ve Siralama:** Gorevler sayfa sayfa listelenebilir ve
  tarihe veya baslige gore siralanabilir.
- **Raporlama:** Tamamlanan/bekleyen gorev sayilari ve genel sistem
  ozeti alinabilir (GET /reports/...).

## 4. Kullanilan Teknolojiler ve Yapilar

- **Node.js:** Sunucu tarafi calisma ortami.
- **Express.js:** Sunucu ve routing (adres yonlendirme) altyapisi.
- **REST API:** Tum islemler HTTP metodlariyla (GET, POST, PUT, DELETE)
  yapilir.
- **Middleware:** Istekleri kaydeden bir logger ve gelen veriyi
  dogrulayan bir validation katmani kullanilmistir.
- **JSON Veri Yonetimi:** Gorevler `data/tasks.json` dosyasinda tutulur.

## 5. Proje Mimarisi

Proje, sorumluluklarin ayrilmasi (separation of concerns) prensibine
gore katmanli bir yapida duzenlenmistir:

- **routes/** klasoru gelen istegin hangi adrese ait oldugunu belirler.
- **controllers/** klasoru asil is mantigini (gorev ekleme, silme vb.)
  icerir.
- **middleware/** klasoru loglama ve dogrulama gibi ara islemleri yapar.
- **data/** klasoru veri okuma/yazma islemlerini yonetir.

Bu yapi sayesinde kod okunabilir, bakimi kolay ve gelistirilebilir bir
sekilde organize edilmistir.

## 6. Sonuc

TASKFLOW projesi; REST API tasarimi, CRUD operasyonlari, routing,
middleware kullanimi ve JSON tabanli veri yonetimi konularini kapsayan,
gercek hayatta kullanilabilecek islevsel bir arka uc uygulamasidir.
Tum uclar Postman uzerinden test edilerek dogru calistigi
dogrulanmistir.
