// /tasks altindaki tum adreslerin (route) tanimlandigi dosya.
// Her adresi ilgili controller fonksiyonuna baglar.

const express = require("express");
const router = express.Router();

const {
  tumGorevler,
  gorevDetay,
  gorevEkle,
  gorevGuncelle,
  gorevSil,
} = require("../controllers/taskController");

const validateTask = require("../middleware/validateTask");
const { gorevleriOku } = require("../data/store");

// ONEMLI: /tasks/search ve /tasks/assignee gibi sabit yollari
// /tasks/:id'den ONCE yazmamiz gerekiyor. Aksi halde Express
// "search" kelimesini bir id sanip yanlis fonksiyona yonlendirir.

// GET /tasks/search?keyword=login  -> baslikta arama
router.get("/search", (req, res) => {
  const { keyword } = req.query;
  let gorevler = gorevleriOku();

  if (keyword) {
    const kelime = keyword.toLowerCase();
    gorevler = gorevler.filter((g) => g.title.toLowerCase().includes(kelime));
  }

  res.json({ basarili: true, adet: gorevler.length, veri: gorevler });
});

// GET /tasks/assignee/musa  -> belirli bir kisiye atanan gorevler
router.get("/assignee/:name", (req, res) => {
  const gorevler = gorevleriOku();
  const kisi = req.params.name;
  const sonuc = gorevler.filter((g) => g.assignee === kisi);

  res.json({ basarili: true, adet: sonuc.length, veri: sonuc });
});

// Temel CRUD adresleri
router.get("/", tumGorevler); // Listeleme (+ filtreleme, siralama, sayfalama)
router.get("/:id", gorevDetay); // Tek gorev detayi
router.post("/", validateTask, gorevEkle); // Ekleme (once dogrulama)
// Guncellemede sadece degistirilmek istenen alanlar gonderilebilsin diye
// tam dogrulama yapmiyoruz; gonderilmeyen alanlar eski degerini korur.
router.put("/:id", gorevGuncelle); // Guncelleme
router.delete("/:id", gorevSil); // Silme

module.exports = router;
