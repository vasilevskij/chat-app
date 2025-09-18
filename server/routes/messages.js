import express from "express";
import Message from "../models/Message.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Получить все сообщения
router.get("/", async (req, res) => {
  const messages = await Message.find().sort({ createdAt: 1 });
  res.json(messages);
});


// Отправить сообщение
router.post("/", auth, async (req, res) => {
  const { text } = req.body;
  const msg = new Message({
    text,
    author: req.user.nickname,
    authorId: req.user.id
  });
  await msg.save();
  res.json(msg);
});

// Редактировать сообщение
router.put("/:id", auth, async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;

  const msg = await Message.findById(id);
  if (!msg) return res.status(404).json({ error: "Сообщение не найдено" });
  if (msg.authorId.toString() !== req.user.id)
    return res.status(403).json({ error: "Нет прав" });

  msg.text = text;
  msg.updatedAt = new Date();
  await msg.save();

  res.json(msg);
});

// Удалить сообщение
router.delete("/:id", auth, async (req, res) => {
  const { id } = req.params;

  const msg = await Message.findById(id);
  if (!msg) return res.status(404).json({ error: "Сообщение не найдено" });
  if (msg.authorId.toString() !== req.user.id)
    return res.status(403).json({ error: "Нет прав" });

  await msg.deleteOne();
  res.json({ success: true });
});

export default router;