import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Ism kiritilishi kerak"],
    },
    email: {
      type: String,
      required: [true, "Email kiritilishi kerak"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Parol kiritilishi kerak"],
    },
    role: {
      type: String,
      enum: ["admin", "seller"], // admin yoki sotuvchi
      default: "seller",
    },
  },
  { timestamps: true }
);

// Parolni saqlashdan oldin hash qilish
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Parolni tekshirish uchun method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
