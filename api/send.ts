import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  // CORS handling if needed, though usually same-origin for this setup
  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  if (request.method !== 'POST') {
    return response.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { name, email, company, phone, interest, quantity, message } = request.body;

    if (!name || !email || !company) {
      return response.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const { data, error } = await resend.emails.send({
      from: 'Unity Processing <unityprocessing@unityprocessing.com>', // Use your verified domain here in production
      to: ['shakir@unityprocessing.com'],
      reply_to: email,
      subject: `New Quote Request from ${company}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a2a3a; border-bottom: 2px solid #ff7a21; padding-bottom: 10px;">New Quote Request</h2>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <p><strong>Company:</strong> ${company}</p>
            <p><strong>Contact Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          </div>

          <div style="margin-top: 20px;">
            <h3 style="color: #1a2a3a;">Product Interest</h3>
            <p><strong>Category:</strong> ${interest || 'General Inquiry'}</p>
            <p><strong>Quantity:</strong> ${quantity || 'Not specified'}</p>
          </div>

          <div style="margin-top: 20px;">
            <h3 style="color: #1a2a3a;">Additional Details</h3>
            <p style="white-space: pre-wrap; color: #4b5563;">${message || 'No additional details provided.'}</p>
          </div>
          
          <p style="margin-top: 30px; font-size: 12px; color: #9ca3af; text-align: center;">
            Sent from Unity Processing Website
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend API Error:', error);
      return response.status(400).json({ success: false, error: error.message });
    }

    return response.status(200).json({ success: true, id: data?.id });
  } catch (error) {
    console.error('Server Error:', error);
    return response.status(500).json({ success: false, error: 'Internal Server Error' });
  }
}
