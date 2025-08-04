const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { getTransporter } = require('../services/mailer');
const authMiddleware = require('../middlewares/authMiddleware');
const multer = require('multer');

const router = express.Router();
const prisma = new PrismaClient();

// Multer in memory storage per salvare file in buffer
const storage = multer.memoryStorage();
const upload = multer({ storage });

// POST /message/send con allegati (solo utenti autenticati)
router.post(
  '/send',
  authMiddleware,
  upload.array('attachments', 10), // massimo 10 file
  async (req, res) => {
    const { recipientEmail, subject, body, provider } = req.body;
    const senderId = req.user.id;

    // Validazione campi obbligatori
    if (!recipientEmail || !subject || !body || !provider) {
      return res.status(400).json({
        error: 'Tutti i campi recipientEmail, subject, body e provider sono obbligatori.'
      });
    }

    try {
      const transporter = getTransporter(provider);

      const fromEmail =
        provider === 'zoho'
          ? process.env.ZOHO_EMAIL_USER
          : provider === 'gmail'
          ? process.env.GMAIL_EMAIL_USER
          : null;

      if (!fromEmail) {
        return res.status(400).json({ error: 'Provider email non supportato.' });
      }

      // Prepara allegati con content buffer
      const attachments = req.files?.map(file => ({
        filename: file.originalname,
        content: file.buffer
      })) || [];

      // Invia email con allegati
      await transporter.sendMail({
        from: fromEmail,
        to: recipientEmail,
        subject,
        text: body,
        attachments
      });

      // Salva messaggio nel DB
      const message = await prisma.message.create({
        data: {
          senderId,
          recipientEmail,
          subject,
          body,
          provider
        }
      });

      // Salva allegati nel DB (buffer content)
      for (const file of req.files || []) {
        await prisma.attachment.create({
          data: {
            messageId: message.id,
            filename: file.originalname,
            filepath: null,
            mimetype: file.mimetype,
            size: file.size,
            content: file.buffer
          }
        });
      }

      return res.status(200).json({
        message: 'Email inviata e salvata con successo',
        data: message
      });

    } catch (error) {
      console.error('Errore durante invio email:', error);
      return res.status(500).json({
        error: "Errore durante l'invio della email",
        details: error.message
      });
    }
  }
);

module.exports = router;
