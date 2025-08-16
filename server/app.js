require('dotenv').config();
const express = require('express');
const fs = require('fs');
const app = express();
const qr = require('qrcode');
const cors = require("cors");

const PORT = process.env.PORT || 4001;
const STORAGE_PATH = process.env.STORAGE_PATH || 'storage';

// Ensuring the folder exists
fs.mkdirSync(`${STORAGE_PATH}/qr`, { recursive: true });

// storage folder statically
app.use(express.static(STORAGE_PATH));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: process.env.FRONT_END,
    methods: ['GET', 'POST'],
    credentials: true
}))

const generateQRCODE = async (url) => {

    return await qr.toDataURL(url, { width: '300' });
}

app.post("/generate", async (req, res) => {
    try {
        const { url } = req.body;
        const originalString = await generateQRCODE(url);
        const base64Data = originalString.split(",")[1];
        const imageBuffer = Buffer.from(base64Data, "base64");

        const timestamp = Date.now();
        const filename = `${STORAGE_PATH}/qr/${timestamp}.png`;
        fs.writeFileSync(filename, imageBuffer);

        res.json({
            status: true,
            message: "QR code generated successfully",
            path: `/qr/${timestamp}.png`
        });
    } catch (err) {
        console.error(err);
        res.json({ status: false, message: "QR code generation failed" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
