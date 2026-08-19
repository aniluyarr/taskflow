// /reports altindaki raporlama adreslerinin tanimlandigi dosya.

const express = require("express");
const router = express.Router();

const {
  tamamlananlar,
  bekleyenler,
  ozet,
} = require("../controllers/reportController");

router.get("/completed", tamamlananlar); // Tamamlanan gorev sayisi
router.get("/pending", bekleyenler); // Bekleyen gorev sayisi
router.get("/summary", ozet); // Genel sistem ozeti

module.exports = router;
