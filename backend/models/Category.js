import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  { name: { type: String, required: true, trim: true, maxlength: 40 } },
  { timestamps: true }
);

// "Design" and "design" are the same category
categorySchema.index({ name: 1 }, { unique: true, collation: { locale: "en", strength: 2 } });

export default mongoose.model("Category", categorySchema);
