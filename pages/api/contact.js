// API route -> POST /api/contact
// This code only runs on the server. For now it checks the message and prints it
// in the terminal; later it could send an email or save it in a database.
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST is allowed." });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in all the fields." });
  }
  if (!email.includes("@")) {
    return res.status(400).json({ error: "This email doesn't look valid." });
  }

  console.log(`New message from ${name} (${email}): ${message}`);
  return res.status(200).json({ ok: true });
}
