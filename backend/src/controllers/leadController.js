import Lead from "../models/Lead.js";
import csv from "csv-parser";
import fs from "fs";

// 📌 Lid qo‘shish (bitta raqam)
export const addLead = async (req, res) => {
  try {
    const { phone } = req.body;

    const exists = await Lead.findOne({ phone });
    if (exists) {
      return res.status(400).json({ message: "Bu raqam allaqachon mavjud" });
    }

    const lead = await Lead.create({ phone });
    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

// 📌 Lidlarni olish
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

// 📌 CSV yuklab, lidlarni import qilish
export const importLeads = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "CSV fayl yuklanmadi" });
    }

    const results = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (data) => {
        if (data.phone) {
          results.push({ phone: data.phone });
        }
      })
      .on("end", async () => {
        try {
          const inserted = await Lead.insertMany(results, { ordered: false });
          res.json({ message: "Lidlar yuklandi", count: inserted.length });
        } catch (err) {
          res.status(500).json({ message: "Import xatosi", error: err.message });
        } finally {
          fs.unlinkSync(req.file.path); // vaqtinchalik faylni o‘chirish
        }
      });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

// 📌 Lid statusini yangilash
export const updateLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, assignedTo } = req.body;

    const lead = await Lead.findById(id);
    if (!lead) {
      return res.status(404).json({ message: "Lid topilmadi" });
    }

    lead.status = status || lead.status;
    if (assignedTo) lead.assignedTo = assignedTo;

    await lead.save();
    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};
