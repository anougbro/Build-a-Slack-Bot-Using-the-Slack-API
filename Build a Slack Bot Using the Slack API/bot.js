require('dotenv').config();
const { App, LogLevel } = require('@slack/bolt');

// ---------------------------------------------------------------------------
// App setup
// ---------------------------------------------------------------------------
// Socket Mode is used here so you can run this bot locally without exposing
// a public URL (no ngrok needed). If you'd rather use the classic HTTP
// Events API endpoint instead, see the README for the alternate config.
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,       // starts with xoxb-
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,    // starts with xapp-
  logLevel: LogLevel.INFO,
});

// ---------------------------------------------------------------------------
// Slash command: /hello
// ---------------------------------------------------------------------------
// Requires a slash command named /hello to be created in your Slack app
// config (Features > Slash Commands) pointing at any placeholder URL when
// using Socket Mode.
app.command('/hello', async ({ command, ack, respond }) => {
  await ack(); // Slack requires an ack within 3 seconds

  await respond({
    response_type: 'in_channel', // visible to everyone in the channel
    text: `👋 Hello, <@${command.user_id}>! I'm your friendly Slack bot.`,
  });
});

// ---------------------------------------------------------------------------
// Message events (Events API: message.channels / message.im etc.)
// ---------------------------------------------------------------------------
// Logs every message the bot can see, and replies to simple greetings.
app.message(async ({ message, say, logger }) => {
  // Ignore subtypes like message_changed, channel_join, bot_message, etc.
  if (message.subtype) return;

  logger.info(
    `[LOG] channel=${message.channel} user=${message.user} text="${message.text}"`
  );

  const text = (message.text || '').toLowerCase();

  if (/\b(hi|hello|hey)\b/.test(text)) {
    await say(`Hey there, <@${message.user}>! 👋 How can I help?`);
  }
});

// ---------------------------------------------------------------------------
// Global error handler
// ---------------------------------------------------------------------------
app.error((error) => {
  console.error('Bolt app error:', error);
});

// ---------------------------------------------------------------------------
// Start the bot
// ---------------------------------------------------------------------------
(async () => {
  await app.start();
  console.log('⚡️ Slack bot is running (Socket Mode)!');
})();
