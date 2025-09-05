import http from "http";
import { Server } from "socket.io";
import app from "./app.js";

const PORT = process.env.PORT || 5000;

// HTTP server
const server = http.createServer(app);

// WebSocket (Socket.io) ulash
const io = new Server(server, {
  cors: {
    origin: "*", // productionda faqat frontend domenini yozamiz
    methods: ["GET", "POST"],
  },
});

// Socket.io eventlari
io.on("connection", (socket) => {
  console.log("🔌 Yangi client ulandi:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ Client uzildi:", socket.id);
  });
});

// Socket’ni butun app ichida ishlatish uchun global qilish
app.set("io", io);

// Serverni ishga tushirish
server.listen(PORT, () => {
  console.log(`🚀 Server ${PORT}-portda ishlayapti`);
});
    