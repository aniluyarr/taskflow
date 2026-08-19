# TASKFLOW - Gorev ve Proje Yonetim Sistemi API

Node.js ve Express.js kullanilarak gelistirilmis bir REST API projesidir.
Bir yazilim ekibinin gorevlerini olusturmasini, calisanlara atamasini,
durumlarini takip etmesini ve raporlamasini saglar. Veriler bir JSON
dosyasinda (`data/tasks.json`) tutulur.

## Kullanilan Teknolojiler

- Node.js
- Express.js
- REST API mimarisi

## Kurulum

1. Projeyi bilgisayariniza indirin.
2. Proje klasorunun icinde bir terminal acin.
3. Bagimliliklari kurun:

```
npm install
```

4. Sunucuyu baslatin:

```
npm start
```

Basarili olursa terminalde su yaziyi gorursunuz:

```
TASKFLOW API http://localhost:4000 adresinde calisiyor
```

API artik `http://localhost:4000` adresinden istekleri karsilar.

## Klasor Yapisi

```
taskflow/
├── server.js               # Uygulamanin giris noktasi
├── package.json
├── routes/
│   ├── tasks.js            # /tasks adresleri
│   └── reports.js          # /reports adresleri
├── controllers/
│   ├── taskController.js   # Gorev islemleri (CRUD)
│   └── reportController.js # Raporlama islemleri
├── middleware/
│   ├── logger.js          # Istekleri kaydeden middleware
│   └── validateTask.js    # Gelen veriyi dogrulayan middleware
└── data/
    ├── store.js           # JSON dosyasi okuma/yazma yardimcisi
    └── tasks.json         # Gorevlerin tutuldugu veri dosyasi
```

## API Endpoint Listesi

### Gorevler (Tasks)

| Metod  | Adres              | Aciklama                          |
|--------|--------------------|-----------------------------------|
| GET    | /tasks             | Tum gorevleri listeler            |
| GET    | /tasks/:id         | Belirli bir gorevin detayi        |
| POST   | /tasks             | Yeni gorev ekler                  |
| PUT    | /tasks/:id         | Gorevi gunceller                  |
| DELETE | /tasks/:id         | Gorevi siler                      |

### Filtreleme, Arama ve Sayfalama (GET /tasks)

| Ornek                              | Aciklama                       |
|------------------------------------|--------------------------------|
| /tasks?status=completed            | Duruma gore filtreler          |
| /tasks?priority=high               | Oncelige gore filtreler        |
| /tasks?assignee=musa               | Atanan kisiye gore filtreler   |
| /tasks?keyword=login               | Baslikta arama yapar           |
| /tasks?sort=createdAt              | Tarihe gore siralar            |
| /tasks?page=1&limit=10             | Sayfalama yapar                |
| /tasks/search?keyword=api          | Ayri arama adresi              |
| /tasks/assignee/musa               | Kisiye atanan gorevler         |

### Raporlar (Reports)

| Metod | Adres               | Aciklama                     |
|-------|---------------------|------------------------------|
| GET   | /reports/completed  | Tamamlanan gorev sayisi      |
| GET   | /reports/pending    | Bekleyen gorev sayisi        |
| GET   | /reports/summary    | Genel sistem ozeti           |

## Gorev (Task) Veri Yapisi

```json
{
  "id": 1,
  "title": "Login sayfasi tasarimi",
  "description": "Kullanici giris ekraninin arayuzu hazirlanacak",
  "status": "completed",
  "priority": "high",
  "assignee": "musa",
  "createdAt": "2026-07-20T09:15:00.000Z"
}
```

- **status**: `pending`, `in-progress`, `completed`
- **priority**: `low`, `medium`, `high`

## Ornek Istekler

Yeni gorev ekleme:

```
POST /tasks
Content-Type: application/json

{
  "title": "Yeni ozellik gelistir",
  "description": "Kullanicilar profil fotografi yukleyebilsin",
  "priority": "medium",
  "assignee": "elif"
}
```

Basarili cevap (201 Created):

```json
{
  "basarili": true,
  "mesaj": "Gorev basariyla olusturuldu",
  "veri": { "id": 4, "title": "Yeni ozellik gelistir", "...": "..." }
}
```

Eksik veri gonderilirse (400 Bad Request):

```json
{
  "basarili": false,
  "mesaj": "Gonderilen veri gecersiz",
  "hatalar": ["title alani zorunludur ve bos olamaz"]
}
```

## Middleware Yapisi

- **logger.js**: Gelen her istegin metodunu, adresini ve zamanini hem
  konsola hem de `istekler.log` dosyasina yazar.
- **validateTask.js**: Gorev eklerken gonderilen verinin dogrulugunu
  kontrol eder; hatali veride 400 dondurur.
