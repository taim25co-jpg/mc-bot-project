const express = require("express");
const mineflayer = require("mineflayer");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

let bot = null;

app.get("/start", (req, res) => {
  const { ip, port, username } = req.query;

  if (bot) {
    bot.end();
    bot = null;
  }

  bot = mineflayer.createBot({
    host: ip,
    port: parseInt(port) || 25565,
    username: username || "Bot",
  });

  bot.once("spawn", () => {
    console.log("Bot دخل السيرفر!");
    res.send("✅ تم تشغيل البوت والدخول للسيرفر!");
  });

  bot.on("error", (err) => {
    console.log("❌ خطأ:", err);
    res.send("❌ حدث خطأ: " + err.message);
  });

  bot.on("end", () => {
    console.log("🔴 البوت خرج من السيرفر");
  });
});

app.listen(PORT, () => {
  console.log(`🌐 السيرفر شغال على http://localhost:${PORT}`);
});
