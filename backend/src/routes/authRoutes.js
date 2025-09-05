import express from "express";
import { register, login, getMe } from "../controllers/authController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// 📌 Ro‘yxatdan o‘tish (faqat admin)
router.post("/register", protect, adminOnly, register);

// 📌 Login qilish
router.post("/login", login);

// 📌 Hozirgi userni olish
router.get("/me", protect, getMe);

export default router;
