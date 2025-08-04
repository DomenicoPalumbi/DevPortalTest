const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');

dotenv.config();
const app = express();
const prisma = new PrismaClient();
const authMiddleware = require('./middlewares/authMiddleware');

app.use(cors());
app.use(express.json());

// Importa le rotte di autenticazione
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

// Importa le rotte dei messaggi (email)
const messageRoutes = require('./routes/message');
app.use('/message', messageRoutes);

app.get('/protected-route', authMiddleware, (req, res) => {
  res.json({ message: `Benvenuto utente con ID ${req.user.id}` });
});

app.get('/', (req, res) => {
  res.send('DevPortal API is running...');
});
const chatRoutes = require('./routes/chat');
app.use('/chat', chatRoutes);
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
