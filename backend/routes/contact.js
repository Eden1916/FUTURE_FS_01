const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const Message = require('../models/Message');

// Rate limiter: max 5 requests per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many messages sent. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Validation rules
const validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 200 }),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 10, max: 2000 }),
];

// Create email transporter
const createTransporter = () =>
  nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT, 10),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

// POST /api/contact
router.post('/', contactLimiter, validateContact, async (req, res, next) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { name, email, subject, message } = req.body;
  const ip = req.ip || req.connection.remoteAddress;

  try {
    // Save to MongoDB
    const newMessage = await Message.create({ name, email, subject, message, ipAddress: ip });

    // Send email notification (non-blocking — don't fail if email fails)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = createTransporter();
        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_TO,
          subject: `[Portfolio] ${subject}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #6c63ff;">New Portfolio Message</h2>
              <table style="width:100%; border-collapse: collapse;">
                <tr><td style="padding:8px; font-weight:bold;">Name:</td><td style="padding:8px;">${name}</td></tr>
                <tr style="background:#f9f9f9"><td style="padding:8px; font-weight:bold;">Email:</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
                <tr><td style="padding:8px; font-weight:bold;">Subject:</td><td style="padding:8px;">${subject}</td></tr>
              </table>
              <div style="margin-top:20px; padding:16px; background:#f4f4f8; border-radius:8px;">
                <p style="margin:0; white-space: pre-line;">${message}</p>
              </div>
              <p style="color:#999; font-size:12px; margin-top:20px;">Sent at ${new Date().toUTCString()} · ID: ${newMessage._id}</p>
            </div>
          `,
          replyTo: email,
        });

        // Auto-reply to sender
        await transporter.sendMail({
          from: `"Your Name" <${process.env.EMAIL_USER}>`,
          to: email,
          subject: 'Got your message — I\'ll be in touch!',
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #6c63ff;">Thanks for reaching out, ${name}!</h2>
              <p>I've received your message and will get back to you as soon as possible, usually within 24–48 hours.</p>
              <blockquote style="border-left: 3px solid #6c63ff; padding-left: 16px; color: #555;">
                <strong>Your message:</strong><br/>
                <em>${message}</em>
              </blockquote>
              <p>Cheers,<br/><strong>Your Name</strong></p>
            </div>
          `,
        });
      } catch (emailErr) {
        console.error('[Email Error]', emailErr.message);
        // Don't fail the request if email errors out
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Your message has been received!',
      id: newMessage._id,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/contact — list messages (protected, basic for demo)
router.get('/', async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, count: messages.length, data: messages });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
