const express = require('express');
const { OpenAI } = require('openai');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();
const prisma = new PrismaClient();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/', authMiddleware, async (req, res) => {
  const { message } = req.body;
  const userId = req.user.id; // ← preso dal middleware

  if (!message) return res.status(400).json({ error: 'Messaggio mancante' });

  try {
    // 1. Risposta AI da OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }],
    });

    const reply = completion.choices[0].message.content;

    // 2. Salva il messaggio utente
    await prisma.chatMessage.create({
      data: {
        role: 'user',
        content: message,
        userId: userId,
      },
    });

    // 3. Salva il messaggio bot
    await prisma.chatMessage.create({
      data: {
        role: 'bot',
        content: reply,
        userId: userId,
      },
    });

    // 4. Rispondi al frontend
    res.json({ reply });

  } catch (err) {
    console.error('Errore AI o DB:', err);
    res.status(500).json({ error: 'Errore generazione AI o salvataggio' });
  }
});
router.get('/history', authMiddleware, async (req, res) => {
  const userId = req.user.id;

  try {
    const messages = await prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        role: true,
        content: true,
        createdAt: true,
      },
    });

    res.json({ messages });
  } catch (err) {
    console.error("Errore nel recupero messaggi:", err);
    res.status(500).json({ error: "Errore nel recupero della cronologia" });
  }
});


module.exports = router;
