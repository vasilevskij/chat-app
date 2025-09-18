import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  author: { type: String, required: true }, // nickname
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

export default mongoose.model("Message", messageSchema);