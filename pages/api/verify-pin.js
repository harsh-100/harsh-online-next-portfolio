export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { pin } = req.body;

  if (!pin) {
    return res.status(400).json({ error: "PIN is required" });
  }

  if (pin === process.env.MY_SECRET_PIN) {
    return res.status(200).json({ success: true });
  }

  return res.status(401).json({ error: "Invalid PIN" });
}
