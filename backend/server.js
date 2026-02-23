const express = require("express");
const cors = require("cors");
const QRCode = require("qrcode");

const app = express();
app.use(cors());

const UPI_ID = "6304101559@ybl";

app.get("/qr", async (req, res) => {
  const amount = req.query.amount;

  if (!amount) {
    return res.status(400).json({ error: "Amount missing" });
  }

  const upiUrl =
    `upi://pay?pa=${UPI_ID}&pn=MiniEcommerce&am=${amount}&cu=INR`;

  try {
    const qr = await QRCode.toDataURL(upiUrl);
    res.json({ qr });
  } catch (err) {
    res.status(500).json({ error: "QR generation failed" });
  }
});

app.listen(3000, () => {
  console.log("✅ Backend running at http://localhost:3000");
});
