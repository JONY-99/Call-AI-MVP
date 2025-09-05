import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Token olish
      token = req.headers.authorization.split(" ")[1];

      // Tokenni verify qilish
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Userni olish (parolsiz)
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User topilmadi" });
      }

      next();
    } catch (error) {
      console.error("Auth xatosi:", error);
      return res.status(401).json({ message: "Token noto‘g‘ri yoki eskirgan" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Token yo‘q, ruxsat berilmagan" });
  }
};

// Faqat admin uchun ruxsat
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Faqat admin kirishi mumkin" });
  }
};
