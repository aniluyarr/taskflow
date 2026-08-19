// TASKFLOW - Gorev ve Proje Yonetim Sistemi API
// Uygulamanin giris noktasi. Sunucu burada kurulur ve calistirilir.

const express = require("express");
const app = express();

// Kendi yazdigimiz middleware ve route dosyalari
const logger = require("./middleware/logger");
const taskRoutes = require("./routes/tasks");
const reportRoutes = require("./routes/reports");

const PORT = 4000;

// Gelen isteklerdeki JSON govdesini otomatik olarak okuyabilmek icin.
// Bu olmadan req.body bos gelir.
app.use(express.json());

// Her istekte calisacak loglama middleware'i.
// Route'lardan once yaziyoruz ki tum istekleri yakalasin.
app.use(logger);

// Basit bir karsilama adresi (API ayakta mi diye bakmak icin)
app.get("/", (req, res) => {
  res.json({
    mesaj: "TASKFLOW API calisiyor",
    surum: "1.0.0",
  });
});

// Route dosyalarini ilgili on eklere bagliyoruz
app.use("/tasks", taskRoutes);
app.use("/reports", reportRoutes);

// Tanimli olmayan bir adrese istek gelirse 404 dondur
app.use((req, res) => {
  res.status(404).json({
    basarili: false,
    mesaj: "Boyle bir adres bulunamadi",
  });
});

// Sunucuyu baslat
app.listen(PORT, () => {
  console.log(`TASKFLOW API http://localhost:${PORT} adresinde calisiyor`);
});
