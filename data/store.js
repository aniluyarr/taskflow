// Bu dosya gorevlerin JSON dosyasindan okunmasi ve dosyaya
// yazilmasi islerini tek yerden yonetir. Boylece controller
// tarafinda surekli dosya islemleriyle ugrasmak zorunda kalmiyoruz.

const fs = require("fs");
const path = require("path");

// Verilerin tutuldugu dosyanin tam yolu
const dosyaYolu = path.join(__dirname, "tasks.json");

// Tum gorevleri dosyadan okuyup dizi olarak dondurur
function gorevleriOku() {
  const icerik = fs.readFileSync(dosyaYolu, "utf-8");
  return JSON.parse(icerik);
}

// Verilen gorev dizisini JSON dosyasina yazar.
// null, 2 kismi dosyanin duzenli (girintili) gorunmesini saglar.
function gorevleriYaz(gorevler) {
  fs.writeFileSync(dosyaYolu, JSON.stringify(gorevler, null, 2), "utf-8");
}

// Yeni gorev eklerken id verebilmek icin mevcut en buyuk id'yi buluyoruz.
// Liste bossa 1'den basliyoruz.
function siradakiId(gorevler) {
  if (gorevler.length === 0) {
    return 1;
  }
  const idler = gorevler.map((g) => g.id);
  return Math.max(...idler) + 1;
}

module.exports = { gorevleriOku, gorevleriYaz, siradakiId };
