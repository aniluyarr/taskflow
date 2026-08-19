// Gorevlerle ilgili tum islemler (ekle, listele, detay, guncelle, sil)
// bu dosyada tutuluyor. Veri okuma/yazma isini data/store.js yapiyor.

const { gorevleriOku, gorevleriYaz, siradakiId } = require("../data/store");

// GET /tasks
// Tum gorevleri listeler. Ayrica istege bagli olarak
// filtreleme, arama, siralama ve sayfalama destekler.
function tumGorevler(req, res) {
  let gorevler = gorevleriOku();

  const { status, priority, assignee, keyword, sort, page, limit } = req.query;

  // Duruma gore filtrele (ornek: /tasks?status=completed)
  if (status) {
    gorevler = gorevler.filter((g) => g.status === status);
  }

  // Oncelige gore filtrele (ornek: /tasks?priority=high)
  if (priority) {
    gorevler = gorevler.filter((g) => g.priority === priority);
  }

  // Atanan kisiye gore filtrele (ornek: /tasks?assignee=musa)
  if (assignee) {
    gorevler = gorevler.filter((g) => g.assignee === assignee);
  }

  // Anahtar kelimeyle basliklarda arama yap (ornek: /tasks?keyword=login)
  if (keyword) {
    const kelime = keyword.toLowerCase();
    gorevler = gorevler.filter((g) =>
      g.title.toLowerCase().includes(kelime)
    );
  }

  // Siralama (ornek: /tasks?sort=createdAt)
  // Basit tutmak icin sadece createdAt ve title'a gore siraliyoruz.
  if (sort === "createdAt") {
    gorevler.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sort === "title") {
    gorevler.sort((a, b) => a.title.localeCompare(b.title));
  }

  // Toplam sayiyi sayfalamadan once alalim ki cevapta gosterebilelim
  const toplam = gorevler.length;

  // Sayfalama (ornek: /tasks?page=1&limit=10)
  if (page && limit) {
    const sayfa = parseInt(page);
    const adet = parseInt(limit);
    const baslangic = (sayfa - 1) * adet;
    gorevler = gorevler.slice(baslangic, baslangic + adet);
  }

  res.json({
    basarili: true,
    toplam: toplam,
    adet: gorevler.length,
    veri: gorevler,
  });
}

// GET /tasks/:id
// Belirli bir gorevin detayini getirir.
function gorevDetay(req, res) {
  const gorevler = gorevleriOku();
  const id = parseInt(req.params.id);
  const gorev = gorevler.find((g) => g.id === id);

  if (!gorev) {
    return res.status(404).json({
      basarili: false,
      mesaj: "Bu id ile bir gorev bulunamadi",
    });
  }

  res.json({ basarili: true, veri: gorev });
}

// POST /tasks
// Yeni bir gorev olusturur. Gelen verinin dogrulugu validateTask
// middleware'inde kontrol edildigi icin burada tekrar kontrol etmiyoruz.
function gorevEkle(req, res) {
  const gorevler = gorevleriOku();
  const { title, description, priority, assignee, status } = req.body;

  const yeniGorev = {
    id: siradakiId(gorevler),
    title: title,
    description: description,
    // status ve priority gonderilmemisse mantikli varsayilanlar atiyoruz
    status: status || "pending",
    priority: priority || "medium",
    assignee: assignee,
    createdAt: new Date().toISOString(),
  };

  gorevler.push(yeniGorev);
  gorevleriYaz(gorevler);

  // Yeni kayit olustugu icin 201 (Created) donuyoruz
  res.status(201).json({
    basarili: true,
    mesaj: "Gorev basariyla olusturuldu",
    veri: yeniGorev,
  });
}

// PUT /tasks/:id
// Var olan bir gorevi gunceller.
function gorevGuncelle(req, res) {
  const gorevler = gorevleriOku();
  const id = parseInt(req.params.id);
  const sira = gorevler.findIndex((g) => g.id === id);

  if (sira === -1) {
    return res.status(404).json({
      basarili: false,
      mesaj: "Guncellenecek gorev bulunamadi",
    });
  }

  const { title, description, priority, assignee, status } = req.body;

  // Eski gorevin uzerine gelen yeni degerleri yaziyoruz.
  // Bir alan gonderilmemisse eski degerini koruyoruz.
  const guncelGorev = {
    ...gorevler[sira],
    title: title ?? gorevler[sira].title,
    description: description ?? gorevler[sira].description,
    status: status ?? gorevler[sira].status,
    priority: priority ?? gorevler[sira].priority,
    assignee: assignee ?? gorevler[sira].assignee,
  };

  gorevler[sira] = guncelGorev;
  gorevleriYaz(gorevler);

  res.json({
    basarili: true,
    mesaj: "Gorev guncellendi",
    veri: guncelGorev,
  });
}

// DELETE /tasks/:id
// Bir gorevi sistemden siler.
function gorevSil(req, res) {
  const gorevler = gorevleriOku();
  const id = parseInt(req.params.id);
  const sira = gorevler.findIndex((g) => g.id === id);

  if (sira === -1) {
    return res.status(404).json({
      basarili: false,
      mesaj: "Silinecek gorev bulunamadi",
    });
  }

  const silinen = gorevler.splice(sira, 1)[0];
  gorevleriYaz(gorevler);

  res.json({
    basarili: true,
    mesaj: "Gorev silindi",
    veri: silinen,
  });
}

module.exports = {
  tumGorevler,
  gorevDetay,
  gorevEkle,
  gorevGuncelle,
  gorevSil,
};
