export default function handler(req, res) {
  if (req.method === 'POST') {
    const { lat, lon, accuracy } = req.body;
    console.log('位置:', lat, lon, accuracy);
    res.json({ ok: true });
  }
  res.status(405).end();
}
