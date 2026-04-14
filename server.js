const express = require("express");
const cors = require("cors");
const { Client, GatewayIntentBits } = require("discord.js");

const app = express();
app.use(cors());
app.use(express.json());

// CONFIG GLOBAL
let config = {
  bg: "https://picsum.photos/1920/1080",
  music: "",
  links: {
    twitter: "https://x.com/",
    instagram: "https://instagram.com/",
    github: "https://github.com/"
  }
};

// API PRO SITE
app.get("/config", (req, res) => {
  res.json(config);
});

// BOT DISCORD
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessages
  ]
});

client.on("ready", () => {
  console.log(`Bot online como ${client.user.tag}`);
});

client.on("messageCreate", async (msg) => {
  if (msg.author.bot) return;

  const args = msg.content.split(" ");

  // COMANDO FUNDO
  if (args[0] === "!bg") {
    config.bg = args[1];
    msg.reply("🌌 Fundo atualizado!");
  }

  // COMANDO TWITTER
  if (args[0] === "!twitter") {
    config.links.twitter = args[1];
    msg.reply("🐦 Twitter atualizado!");
  }

  // COMANDO INSTAGRAM
  if (args[0] === "!insta") {
    config.links.instagram = args[1];
    msg.reply("📸 Instagram atualizado!");
  }

  // COMANDO GITHUB
  if (args[0] === "!github") {
    config.links.github = args[1];
    msg.reply("💻 GitHub atualizado!");
  }

  // UPLOAD MP3
  if (msg.attachments.size > 0) {
    const file = msg.attachments.first();

    if (file.name.endsWith(".mp3")) {
      config.music = file.url;
      msg.reply("🎵 Música atualizada!");
    }
  }
});

// ⚠️ COLOCA SEU TOKEN AQUI
client.login("SEU_TOKEN_AQUI");

// START API
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
