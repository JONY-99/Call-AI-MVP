import mongoose from "mongoose";

const callLogSchema = new mongoose.Schema(
  {
    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // agar sotuvchiga ulanmagan bo‘lsa
    },
    status: {
      type: String,
      enum: ["no-answer", "answered", "forwarded"],
      required: true,
    },
    duration: {
      type: Number, // qo‘ng‘iroq davomiyligi (sekundlarda)
      default: 0,
    },
  },
  { timestamps: true }
);

const CallLog = mongoose.model("CallLog", callLogSchema);
export default CallLog;
