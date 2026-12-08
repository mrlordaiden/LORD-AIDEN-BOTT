const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply('🔥 LORD AIDEN BOT IS ONLINE!');
});

bot.command('help', (ctx) => {
  ctx.reply(`
👑 LORD AIDEN BOT

Available Commands:

/start - Start the bot
/help - Show commands
/ping - Check bot status
/rules - Group rules
/id - Get your Telegram ID
  `);
});

bot.command('ping', (ctx) => {
  ctx.reply('🏓 PONG! LORD AIDEN IS ACTIVE.');
});

bot.command('rules', (ctx) => {
  ctx.reply('📜 Please respect all members and follow group rules.');
});

bot.command('id', (ctx) => {
  ctx.reply(`Your Telegram ID: ${ctx.from.id}`);
});

bot.launch();

console.log('LORD AIDEN BOT is running!');
