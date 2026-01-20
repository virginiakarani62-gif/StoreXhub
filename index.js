const { Client, GatewayIntentBits, PermissionsBitField } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const PREFIX = "!";
const coins = {};

client.once("ready", () => {
  console.log(`Bot online ως ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const cmd = args.shift().toLowerCase();

  if (cmd === "balance") {
    message.reply(`💰 Coins: ${coins[message.author.id] || 0}`);
  }

  if (cmd === "coins") {
    if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator))
      return message.reply("❌ No permission");

    const user = message.mentions.users.first();
    const amount = parseInt(args[1]);
    if (!user || isNaN(amount)) return;

    coins[user.id] = (coins[user.id] || 0) + amount;
    message.reply(`🪙 ${user.username} τώρα έχει ${coins[user.id]} coins`);
  }

  if (cmd === "scamer") {
    const user = message.mentions.users.first();
    if (!user) return;
    message.channel.send(`🚨 SCAMMER: ${user}`);
  }

  if (cmd === "dmall") {
    message.reply("❌ dm all είναι disabled για safety.");
  }
});

client.login(process.env.TOKEN);
