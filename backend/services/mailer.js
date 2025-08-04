require('dotenv').config();
const nodemailer = require('nodemailer');

const zohoTransport = nodemailer.createTransport({
  host: 'smtp.zoho.eu', // o smtp.zoho.com
  port: 465,
  secure: true,
  auth: {
    user: process.env.ZOHO_EMAIL_USER,
    pass: process.env.ZOHO_EMAIL_PASS,
  },
});

const gmailTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_EMAIL_USER,
    pass: process.env.GMAIL_EMAIL_PASS,
  },
});

function getTransporter(provider) {
  if (provider === 'zoho') return zohoTransport;
  if (provider === 'gmail') return gmailTransporter;
  throw new Error('Provider mail non supportato');
}

module.exports = { getTransporter };
