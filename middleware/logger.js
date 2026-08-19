// Basit bir loglama middleware'i.
// Gelen her istegin metodunu (GET, POST vb.), adresini ve
// istegin geldigi zamani hem konsola hem de bir log dosyasina yazar.

const fs = require("fs");
const path = require("path");

const logDosyasi = path.join(__dirname, "..", "istekler.log");

function logger(req, res, next) {
  const zaman = new Date().toISOString();
  const satir = `[${zaman}] ${req.method} ${req.originalUrl}`;

  // Once konsola bas ki gelistirirken aninda gorelim
  console.log(satir);

  // Sonra ayni satiri log dosyasinin sonuna ekle.
  // appendFile kullaniyoruz ki eski kayitlar silinmesin.
  fs.appendFile(logDosyasi, satir + "\n", (hata) => {
    if (hata) {
      console.error("Log dosyasina yazilamadi:", hata.message);
    }
  });

  // next() cagirmazsak istek burada takilir kalir,
  // bu yuzden isi bitince bir sonraki adima devret.
  next();
}

module.exports = logger;
