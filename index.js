const fs = require("fs");
async function generateQr(text, output = "qrcode.png") {
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  fs.writeFileSync(output, Buffer.from(await res.arrayBuffer()));
  console.log(`✅ QR code saved to ${output}`);
}
const text = process.argv[2];
if (!text) { console.error("Usage: node index.js <text/url>"); process.exit(1); }
generateQr(text).catch((e) => console.error(e.message));
