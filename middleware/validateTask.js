// Gorev ekleme ve guncelleme isteklerinde gonderilen verinin
// dogru olup olmadigini kontrol eden middleware.
// Eksik veya hatali veri varsa istek controller'a hic gitmeden
// 400 (Bad Request) ile geri cevrilir.

// Oncelik ve durum icin kabul ettigimiz degerler
const gecerliOncelikler = ["low", "medium", "high"];
const gecerliDurumlar = ["pending", "in-progress", "completed"];

function validateTask(req, res, next) {
  const { title, description, priority, assignee, status } = req.body;
  const hatalar = [];

  // title zorunlu ve bos olmamali
  if (!title || title.trim() === "") {
    hatalar.push("title alani zorunludur ve bos olamaz");
  }

  // description zorunlu
  if (!description || description.trim() === "") {
    hatalar.push("description alani zorunludur ve bos olamaz");
  }

  // priority gonderildiyse listedeki degerlerden biri olmali
  if (priority && !gecerliOncelikler.includes(priority)) {
    hatalar.push("priority sadece low, medium veya high olabilir");
  }

  // status gonderildiyse listedeki degerlerden biri olmali
  if (status && !gecerliDurumlar.includes(status)) {
    hatalar.push("status sadece pending, in-progress veya completed olabilir");
  }

  // assignee zorunlu
  if (!assignee || assignee.trim() === "") {
    hatalar.push("assignee alani zorunludur");
  }

  // En az bir hata varsa istegi burada durdur
  if (hatalar.length > 0) {
    return res.status(400).json({
      basarili: false,
      mesaj: "Gonderilen veri gecersiz",
      hatalar: hatalar,
    });
  }

  // Her sey yolundaysa controller'a devam et
  next();
}

module.exports = validateTask;
