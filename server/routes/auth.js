import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Регистрация
router.post("/register", async (req, res) => {
  try {
    const { nickname, password } = req.body;
    const existing = await User.findOne({ nickname });
    if (existing) return res.status(400).json({ error: "Ник уже занят" });

    const hash = await bcrypt.hash(password, 10);
    const user = new User({ nickname, passwordHash: hash });
    await user.save();

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Ошибка регистрации" });
  }
});

// Вход
router.post("/login", async (req, res) => {
  try {
    const { nickname, password } = req.body;
    const user = await User.findOne({ nickname });
    if (!user) return res.status(400).json({ error: "Пользователь не найден" });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ error: "Неверный пароль" });

    const token = jwt.sign(
      { id: user._id, nickname: user.nickname },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );

    res.json({ token, nickname: user.nickname });
  } catch (err) {
    res.status(500).json({ error: "Ошибка входа" });
  }
});

export default router;