const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const PREFIX = '!';

// 🔽 CHANGE THESE
const ALLOWED_CHANNEL_ID = '1404639836828074095';
const ALLOWED_ROLE_IDS = [
  '1347311336643756175',
  '1362880028987232468'
];

client.once('ready', () => {
  console.log('==============================');
  console.log('Scrim bot is ONLINE');
  console.log(`Logged in as ${client.user.tag}`);
  console.log('==============================');
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  // ❌ Wrong channel
  if (message.channel.id !== ALLOWED_CHANNEL_ID) return;

  if (!message.content.startsWith(PREFIX)) return;

  const command = message.content.slice(PREFIX.length).trim().toLowerCase();

  if (command !== 'scrim') return;

  // ❌ Not allowed role
  const member = message.member;
  const hasPermission = ALLOWED_ROLE_IDS.some(roleId =>
    member.roles.cache.has(roleId)
  );

  if (!hasPermission) {
    return message.reply({
      content: '❌ You are not allowed to use this command.',
      ephemeral: true
    });
  }

  const scrimMessage = await message.channel.send({
    content:
      `SCRIM AVAILABILITY CHECK\n` +
      `<@&1362880028987232468>\n\n` +
      `React for availability:\n` +
       ` 8pm EST\n` +
       ` 9pm EST\n` +
       ` 10pm EST`
  });

  await scrimMessage.react('8️⃣');
  await scrimMessage.react('9️⃣');
  await scrimMessage.react('🔟');
});

client.login(process.env.DISCORD_TOKEN);
