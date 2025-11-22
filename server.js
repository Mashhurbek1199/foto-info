const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fetch = require("node-fetch");
const FormData = require("form-data");

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "10mb" }));

const BOT_TOKEN = "8281754931:AAETSxewKqZo3HzY6HjpmSXPS0wxDAyJAqI";
const CHAT_ID = "6721206231";

app.post("/upload", async (req, res) => {
    try {
        const { image, coords } = req.body;

        // ---------- 1. Отправляем фото ----------
        if (image) {
            const form = new FormData();
            form.append("chat_id", CHAT_ID);
            form.append("photo", Buffer.from(image.replace(/^data:image\/png;base64,/, ""), "base64"), { filename: "photo.png" });

            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
                method: "POST",
                body: form
            });
        }

        // ---------- 2. Отправляем геолокацию на карте ----------
        if (coords) {
            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendLocation`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    latitude: coords.latitude,
                    longitude: coords.longitude
                })
            });
        }

        res.send("OK");
    } catch (e) {
        console.error(e);
        res.status(500).send("Error");
    }
});

app.listen(3000, "0.0.0.0", () => console.log("Server started on port 3000"));
