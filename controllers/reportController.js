// Raporlama servisleri.
// Gorevler uzerinde sayma ve ozetleme yaparak basit istatistikler dondurur.

const { gorevleriOku } = require("../data/store");

// GET /reports/completed
// Tamamlanmis gorevlerin sayisini dondurur.
function tamamlananlar(req, res) {
  const gorevler = gorevleriOku();
  const tamamlanan = gorevler.filter((g) => g.status === "completed");

  res.json({
    basarili: true,
    tamamlananGorevSayisi: tamamlanan.length,
    veri: tamamlanan,
  });
}

// GET /reports/pending
// Henuz baslanmamis (bekleyen) gorevlerin sayisini dondurur.
function bekleyenler(req, res) {
  const gorevler = gorevleriOku();
  const bekleyen = gorevler.filter((g) => g.status === "pending");

  res.json({
    basarili: true,
    bekleyenGorevSayisi: bekleyen.length,
    veri: bekleyen,
  });
}

// GET /reports/summary
// Sistemin genel ozetini cikarir: toplam gorev ve durumlara gore dagilim.
function ozet(req, res) {
  const gorevler = gorevleriOku();

  const ozetBilgi = {
    toplamGorev: gorevler.length,
    tamamlanan: gorevler.filter((g) => g.status === "completed").length,
    devamEden: gorevler.filter((g) => g.status === "in-progress").length,
    bekleyen: gorevler.filter((g) => g.status === "pending").length,
  };

  res.json({ basarili: true, ozet: ozetBilgi });
}

module.exports = { tamamlananlar, bekleyenler, ozet };
