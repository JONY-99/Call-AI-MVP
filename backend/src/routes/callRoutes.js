import express from "express";
import { callLead, getCallLogs } from "../controllers/callController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 📌 Lidga qo‘ng‘iroq qilish
router.post("/", protect, callLead);

// 📌 Call loglarni olish
router.get("/logs", protect, getCallLogs);

export default router;
