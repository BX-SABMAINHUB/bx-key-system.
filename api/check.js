export default function handler(req, res) {
  const KEYS = [
    "BX-1234",
    "BX-5678",
    "BX-9999"
  ];

  const { key } = req.query;

  if (KEYS.includes(key)) {
    res.status(200).send("true");
  } else {
    res.status(200).send("false");
  }
}
