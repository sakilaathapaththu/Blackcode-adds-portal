// models/User.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    // provider acts as admin; default is now "user"
    role: { type: String, enum: ["user", "provider"], default: "user" },
    // true once the person has proved they own the email address
    emailVerified: { type: Boolean, default: false },
    passwordChangedAt: { type: Date },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  if (!this.isNew) this.passwordChangedAt = new Date();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

/** `issuedAt` is a JWT "iat" value, in seconds. */
userSchema.methods.issuedBeforePasswordChange = function (issuedAt) {
  if (!this.passwordChangedAt) return false;
  return issuedAt < Math.floor(this.passwordChangedAt.getTime() / 1000);
};

userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
