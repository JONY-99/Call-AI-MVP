import express from "express";
import multer from "multer";
import {
  addLead,
  getLeads,
  importLeads,
  updateLeadStatus,
} from "../controllers/leadController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// 📌 Multer fayl yuklash uchun
const upload = multer({ dest: "uploads/" });

// 📌 Bitta lid qo‘shish (admin)
router.post("/", protect, adminOnly, addLead);

// 📌 Barcha lidlarni olish (admin ko‘radi, seller o‘ziga assign qilinganini ko‘radi)
router.get("/", protect, getLeads);

// 📌 CSV yuklash (admin)
router.post("/import", protect, adminOnly, upload.single("file"), importLeads);

// 📌 Lid statusini yangilash
router.put("/:id", protect, updateLeadStatus);

export default router;
