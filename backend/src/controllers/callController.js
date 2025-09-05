import axios from "axios";
import Lead from "../models/Lead.js";
import CallLog from "../models/CallLog.js";

// 📌 Lidga qo‘ng‘iroq qilish
export const callLead = async (req, res) => {
  try {
    const { leadId, sellerId } = req.body;

    // Leadni tekshirish
    const lead = await Lead.findById(leadId);
    if (!lead) {
      return res.status(404).json({ message: "Lid topilmadi" });
    }

    // SIPUNI API chaqirish
    const response = await axios.post(
      "https://api.sipuni.com/api/v1/call", // SIPUNI endpoint
      {
        from: process.env.SIPUNI_NUMBER, // SIP liniya raqam
        to: lead.phone,                   // lead raqami
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.SIPUNI_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Statusni olish (SIPUNI webhook orqali aniq keladi, hozir test uchun)
    const status = response.data.status || "no-answer";

    // Call log yozish
    const callLog = await CallLog.create({
      lead: lead._id,
      seller: sellerId || null,
      status: status === "answered" ? "forwarded" : "no-answer",
      duration: response.data.duration || 0,
    });

    // Lead statusini yangilash
    lead.status = status === "answered" ? "forwarded" : "failed";
    if (sellerId) lead.assignedTo = sellerId;
    await lead.save();

    // Real-time frontendga yuborish (Socket.io)
    const io = req.app.get("io");
    io.emit("callUpdate", { lead, callLog });

    res.json({ message: "Qo‘ng‘iroq yakunlandi", lead, callLog });
  } catch (error) {
    console.error("❌ Call error:", error.message);
    res.status(500).json({ message: "Qo‘ng‘iroqda xatolik", error: error.message });
  }
};

// 📌 Call loglarni olish
export const getCallLogs = async (req, res) => {
  try {
    const logs = await CallLog.find()
      .populate("lead", "phone")
      .populate("seller", "name email");
    res.json(logs);
  } catch (error) {
    console.error("❌ Get call logs error:", error.message);
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};
