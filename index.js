require("dotenv").config();
const { 
  Client, 
  GatewayIntentBits, 
  EmbedBuilder 
} = require("discord.js");

/* =====================================================
   🔧 CLIENT SETUP
===================================================== */

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

/* =====================================================
   ⚙️ CONFIG SECTION
===================================================== */

const CONFIG = {
  embedColor: 0x5865f2,
  footerText: "Welcome System v2",
  showServerName: true,
  showUserTag: true,
  showAccountAge: false
};

/* =====================================================
   🎲 WELCOME MESSAGES (MULTI STYLE SYSTEM)
===================================================== */

const welcomeMessages = [
  "Welcome to the server! 🚀",
  "Glad you’re here! 💙",
  "A new member just joined the squad! 🔥",
  "Let’s build something amazing together! ✨",
  "Big welcome energy detected 👋",
  "You just unlocked a new community 💫",
  "Make yourself at home 🏠",
  "Another legend has entered the server ⚡",
  "We’re stronger with you here 💪",
  "Welcome! Your journey starts now 🌍"
];

/* =====================================================
   🧠 UTILITY FUNCTIONS
===================================================== */

// random message selector
function getRandomMessage() {
  return welcomeMessages[
    Math.floor(Math.random() * welcomeMessages.length)
  ];
}

// format server info safely
function getServerInfo(member) {
  return {
    name: member.guild.name || "Unknown Server",
    memberCount: member.guild.memberCount || 0
  };
}

// safe channel fetch
function getChannel(member, channelId) {
  try {
    return member.guild.channels.cache.get(channelId);
  } catch (err) {
    return null;
  }
}

// create formatted embed header
function createHeader() {
  return "━━━━━━━━━━━━━━━━━━";
}

/* =====================================================
   🎨 EMBED BUILDER SYSTEM
===================================================== */

function createWelcomeEmbed(member) {
  const server = getServerInfo(member);
  const message = getRandomMessage();

  const embed = new EmbedBuilder()
    .setColor(CONFIG.embedColor)
    .setTitle("👋 Welcome to the Community!")
    .setDescription(
      `${message}\n\n` +
      `👤 **User:** <@${member.id}>\n` +
      `🏠 **Server:** ${server.name}\n\n` +
      `${createHeader()}\n` +
      `💬 Be respectful\n` +
      `📜 Read the rules\n` +
      `🚀 Enjoy your stay`
    )
    .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
    .addFields(
      {
        name: "📌 Getting Started",
        value: "Read rules and introduce yourself",
        inline: true
      },
      {
        name: "💬 Community",
        value: "Chat, share, and connect",
        inline: true
      },
      {
        name: "📊 Server Stats",
        value: `Members: ${server.memberCount}`,
        inline: true
      }
    )
    .setFooter({
      text: CONFIG.footerText
    })
    .setTimestamp();

  return embed;
}

/* =====================================================
   🚀 MAIN EVENT SYSTEM
===================================================== */

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
  console.log("Welcome system is active...");
});

/* =====================================================
   👋 MEMBER JOIN EVENT
===================================================== */

client.on("guildMemberAdd", async (member) => {
  const channelId = process.env.WELCOME_CHANNEL_ID;
  const channel = getChannel(member, channelId);

  if (!channel) {
    console.log("Welcome channel not found!");
    return;
  }

  try {
    const embed = createWelcomeEmbed(member);

    await channel.send({
      content: `🎉 Welcome <@${member.id}>!`,
      embeds: [embed]
    });

  } catch (error) {
    console.error("Error sending welcome message:", error);
  }
});

/* =====================================================
   🔐 ERROR HANDLING
===================================================== */

process.on("unhandledRejection", (error) => {
  console.log("Unhandled error:", error);
});

/* =====================================================
   🔑 LOGIN BOT
===================================================== */

client.login(process.env.TOKEN);