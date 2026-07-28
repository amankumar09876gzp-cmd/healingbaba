import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to get nodemailer transporter using environment variables or custom overrides
function getTransporter(customUser?: string, customPass?: string) {
  const user = customUser || process.env.SMTP_USER || process.env.GMAIL_USER;
  const pass = customPass || process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;

  if (!user || !pass) {
    return null;
  }

  return {
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
      tls: {
        rejectUnauthorized: false
      }
    }),
    senderEmail: user,
  };
}

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// SMTP status endpoint
app.get('/api/smtp-status', async (_req, res) => {
  const user = process.env.SMTP_USER || process.env.GMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  const target = process.env.NOTIFICATION_EMAIL || user || 'amankumar09876gzp@gmail.com';

  const configured = Boolean(user && pass);

  if (!configured) {
    return res.json({
      configured: false,
      message: 'Gmail SMTP credentials are not configured in environment secrets.',
      requiredVars: ['SMTP_USER', 'SMTP_PASS'],
      targetEmail: target,
      instructions: [
        '1. Open Google Account -> Security -> 2-Step Verification.',
        '2. At the bottom, generate an App Password (16 letters).',
        '3. Set SMTP_USER (e.g. your-gmail@gmail.com) and SMTP_PASS (the 16-char password) in your Environment / Secrets settings.',
        '4. Set NOTIFICATION_EMAIL to receive patient appointment alerts.'
      ]
    });
  }

  try {
    const config = getTransporter();
    if (!config) {
      return res.json({ configured: false, message: 'Missing SMTP credentials' });
    }
    await config.transporter.verify();
    return res.json({
      configured: true,
      verified: true,
      message: `Gmail SMTP server connection verified successfully for ${user}`,
      senderEmail: user,
      notificationEmail: target
    });
  } catch (err: any) {
    return res.json({
      configured: true,
      verified: false,
      message: `SMTP connection check: ${err.message || err}`,
      senderEmail: user
    });
  }
});

// Send Email endpoint
app.post('/api/send-email', async (req, res) => {
  try {
    const { 
      name, 
      phone, 
      email, 
      date, 
      time, 
      service, 
      message, 
      type, 
      patientAge,
      bookingId,
      smtpUserOverride,
      smtpPassOverride,
      recipientOverride
    } = req.body;

    const user = smtpUserOverride || process.env.SMTP_USER || process.env.GMAIL_USER;
    const pass = smtpPassOverride || process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    const recipient = recipientOverride || process.env.NOTIFICATION_EMAIL || user || 'amankumar09876gzp@gmail.com';

    if (!user || !pass) {
      console.warn('Attempted to send email without Gmail SMTP configuration.');
      return res.status(200).json({ 
        success: false, 
        smtpConfigured: false,
        message: 'Gmail SMTP is not configured. Please add SMTP_USER and SMTP_PASS to environment secrets.',
        data: { name, phone, service, date, time }
      });
    }

    const config = getTransporter(user, pass);
    if (!config) {
      return res.status(200).json({ 
        success: false, 
        smtpConfigured: false,
        message: 'Failed to initialize Gmail SMTP transport.' 
      });
    }

    const isBooking = type === 'Appointment Booking' || Boolean(bookingId || date);
    const subject = isBooking 
      ? `[Healing Baba] New Appointment Booking: ${name || 'Patient'} (${service || 'General Consultation'})`
      : `[Healing Baba] Website Inquiry from ${name || 'Visitor'}`;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8faf8; padding: 24px; border-radius: 16px; border: 1px solid #e2e8f0;">
        <div style="background-color: #0F9D58; padding: 20px; border-radius: 12px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 22px; letter-spacing: 1px;">HEALING BABA VARANASI</h1>
          <p style="margin: 4px 0 0 0; font-size: 13px; opacity: 0.9;">Advanced Acupuncture & Chiropractic Clinic Notification</p>
        </div>

        <div style="background-color: #ffffff; padding: 24px; border-radius: 12px; margin-top: 20px; border: 1px solid #f1f5f9;">
          <h2 style="color: #1e293b; margin-top: 0; font-size: 18px; border-bottom: 2px solid #0F9D58; padding-bottom: 8px;">
            ${isBooking ? '📅 New Appointment Details' : '💬 Website Inquiry Message'}
          </h2>

          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            ${bookingId ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: bold; width: 35%;">Booking Ref:</td><td style="padding: 8px 0; color: #000000; font-weight: bold;">${bookingId}</td></tr>` : ''}
            <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold; width: 35%;">Full Name:</td><td style="padding: 8px 0; color: #1e293b;"><strong>${name || 'N/A'}</strong></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Contact Phone:</td><td style="padding: 8px 0; color: #1e293b;"><a href="tel:${phone}" style="color: #0F9D58; font-weight: bold; text-decoration: none;">${phone || 'N/A'}</a></td></tr>
            ${email ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Email Address:</td><td style="padding: 8px 0; color: #1e293b;">${email}</td></tr>` : ''}
            ${patientAge ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Patient Age:</td><td style="padding: 8px 0; color: #1e293b;">${patientAge} Years</td></tr>` : ''}
            ${service ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Treatment / Service:</td><td style="padding: 8px 0; color: #0F9D58; font-weight: bold;">${service}</td></tr>` : ''}
            ${date ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Preferred Date:</td><td style="padding: 8px 0; color: #1e293b;">${date}</td></tr>` : ''}
            ${time ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Preferred Time:</td><td style="padding: 8px 0; color: #1e293b;">${time}</td></tr>` : ''}
          </table>

          ${message ? `
            <div style="margin-top: 20px; padding: 16px; background-color: #f8faf8; border-left: 4px solid #0F9D58; border-radius: 4px;">
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #64748b; text-transform: uppercase; font-weight: bold;">Chief Complaint / Message:</p>
              <p style="margin: 0; color: #334155; font-style: italic;">"${message}"</p>
            </div>
          ` : ''}
        </div>

        <div style="text-align: center; margin-top: 20px; color: #94a3b8; font-size: 12px;">
          <p style="margin: 0;">Sent automatically via Healing Baba Web Portal via Gmail SMTP</p>
          <p style="margin: 4px 0 0 0;">Recipient: ${recipient}</p>
        </div>
      </div>
    `;

    const mailOptions = {
      from: `"Healing Baba Portal" <${user}>`,
      to: recipient,
      replyTo: email || user,
      subject,
      html: htmlContent,
      text: `Healing Baba Notification\nName: ${name}\nPhone: ${phone}\nService: ${service}\nDate: ${date}\nTime: ${time}\nMessage: ${message}`,
    };

    const info = await config.transporter.sendMail(mailOptions);
    console.log('Email sent successfully via Gmail SMTP:', info.messageId);

    return res.status(200).json({
      success: true,
      smtpConfigured: true,
      messageId: info.messageId,
      recipient,
      message: 'Email delivered successfully via Gmail SMTP!'
    });
  } catch (error: any) {
    console.error('Error sending email via SMTP:', error);
    return res.status(500).json({
      success: false,
      smtpConfigured: true,
      error: error.message || 'Failed to send email via SMTP server.'
    });
  }
});

// Test SMTP directly
app.post('/api/test-smtp', async (req, res) => {
  try {
    const { user, pass, recipient } = req.body;

    const smtpUser = user || process.env.SMTP_USER || process.env.GMAIL_USER;
    const smtpPass = pass || process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    const targetEmail = recipient || process.env.NOTIFICATION_EMAIL || smtpUser || 'amankumar09876gzp@gmail.com';

    if (!smtpUser || !smtpPass) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both Gmail email address and 16-character App Password.'
      });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: { user: smtpUser, pass: smtpPass },
      tls: { rejectUnauthorized: false }
    });

    await transporter.verify();

    const mailOptions = {
      from: `"Healing Baba Test" <${smtpUser}>`,
      to: targetEmail,
      subject: '✅ Healing Baba Gmail SMTP Test Email Success',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px;">
          <h2 style="color: #166534; margin-top: 0;">Gmail SMTP Setup Verified!</h2>
          <p>Your Gmail SMTP settings are configured properly for Healing Baba Varanasi.</p>
          <p><strong>Sender Gmail:</strong> ${smtpUser}</p>
          <p><strong>Recipient:</strong> ${targetEmail}</p>
          <p>You will now receive patient appointment alerts directly in your Gmail inbox.</p>
        </div>
      `,
    };

    const result = await transporter.sendMail(mailOptions);

    return res.json({
      success: true,
      message: `Test email sent successfully to ${targetEmail}!`,
      messageId: result.messageId
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to verify or send email via Gmail SMTP.'
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
