const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// POST /auth/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Verifica se l'utente esiste già
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'Email già registrata' });
    }

    // Crittografia password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crea l'utente
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Genera JWT
    const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.status(201).json({
      message: 'Utente registrato con successo',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err) {
  console.error('Errore durante la registrazione:', err);  
  res.status(500).json({ error: 'Errore nel server' });
}

});
// POST /auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Cerca utente con email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: 'Email o password non validi' });
    }

    // Confronta password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(400).json({ error: 'Email o password non validi' });
    }

    // Genera token JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.json({
      message: 'Login effettuato con successo',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Errore durante il login:', err);
    res.status(500).json({ error: 'Errore nel server' });
  }
});
const authMiddleware = require('../middlewares/authMiddleware');

// GET /auth/me
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'Utente non trovato' });
    }

    res.json(user);
  } catch (err) {
    console.error('Errore nella rotta /me:', err);
    res.status(500).json({ error: 'Errore nel server' });
  }
});
router.patch('/edit/user/:id', async (req, res) => {
  const userId = Number(req.params.id);
  const { name, email, role, password } = req.body; // campi da aggiornare

  try {
    const dataToUpdate = {
      ...(name && { name }),
      ...(email && { email }),
      ...(role && { role }),
    };

    if (password) {
      // hash della nuova password
      const hashedPassword = await bcrypt.hash(password, 10);
      dataToUpdate.password = hashedPassword;
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: dataToUpdate,
    });

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Errore durante l\'aggiornamento utente' });
  }
});

// DELETE /auth/user/:id
router.delete('/delete/user/:id', authMiddleware, async (req, res) => {
  const userId = Number(req.params.id);

  try {
    // Se vuoi, puoi aggiungere un controllo per limitare chi può eliminare (es. solo admin o stesso utente)
    // Per esempio:
    // if (req.user.role !== 'ADMIN' && req.user.id !== userId) {
    //   return res.status(403).json({ error: 'Accesso negato' });
    // }

    await prisma.user.delete({
      where: { id: userId },
    });

    res.status(200).json({ message: 'Utente eliminato con successo' });
  } catch (error) {
    console.error('Errore durante la cancellazione utente:', error);
    res.status(500).json({ error: 'Errore nel server durante la cancellazione' });
  }
});





module.exports = router;
