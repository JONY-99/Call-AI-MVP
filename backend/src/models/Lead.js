import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: [true, "Telefon raqam kiritilishi kerak"],
      unique: true,
    },
    status: {
      type: String,
      enum: ["new", "called", "answered", "forwarded", "failed"],
      default: "new",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // sotuvchiga bog‘lash
      default: null,
    },
  },
  { timestamps: true }
);

const Lead = mongoose.model("Lead", leadSchema);
export default Lead;

