// pages/api/contact.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { name, email, message } = req.body;
  // TODO: Insert actual handling logic (e.g., send email, store in DB)
  console.log('Contact form submission:', { name, email, message });
  // For now just respond with success
  return res.status(200).json({ success: true });
}
