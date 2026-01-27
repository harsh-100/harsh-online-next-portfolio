import { Resend } from 'resend';
import { generateAdminEmail, generateCustomerEmail } from '@/utils/emailTemplates';

// Validates if a string looks like an email address
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { problem, otherProblem, name, contact, method } = req.body;

  if (!problem || !name || !contact) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const adminEmail = process.env.ADMIN_EMAIL;
    const fromEmail = process.env.FROM_EMAIL;

    // 1. Send Admin Email
    await resend.emails.send({
      from: fromEmail,
      to: adminEmail,
      subject: `New Business Inquiry: ${problem === 'other' ? 'Custom Problem' : problem}`,
      html: generateAdminEmail({ problem, otherProblem, name, contact, method }),
    });

    // 2. Send Customer Email (only if contact is a valid email)
    if (isValidEmail(contact)) {
      await resend.emails.send({
        from: fromEmail,
        to: contact,
        subject: `I've received your inquiry - Harsh Agarwal`,
        html: generateCustomerEmail(name),
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Email handling error:', error);
    return res.status(500).json({ error: 'Failed to process inquiry' });
  }
}
