# Slack Bot Exercise (Bolt for JavaScript)

A minimal Slack bot that:
- Responds to greetings ("hi", "hello", "hey") in any channel it's in
- Recognizes a `/hello` slash command
- Logs every message it sees via the Events API

This version uses **Socket Mode**, which means you can run it locally without
exposing a public URL (no ngrok/tunnel needed). An alternate config for the
classic HTTP Events API is noted at the bottom.

## Step 1: Create the Slack App

1. Go to https://api.slack.com/apps → **Create New App** → **From scratch**.
2. Name it (e.g. "Exercise Bot") and pick your workspace.

## Step 2: Set OAuth Scopes

Under **OAuth & Permissions** → **Scopes** → **Bot Token Scopes**, add:
- `chat:write` — send messages
- `channels:history` — read message history in public channels
- `commands` — required to receive slash commands

Click **Install to Workspace** at the top of that page, then copy the
**Bot User OAuth Token** (starts with `xoxb-`) — this is your
`SLACK_BOT_TOKEN`.

## Step 3: Enable Socket Mode + Get an App-Level Token

1. Go to **Socket Mode** in the left sidebar and toggle it **On**.
2. This prompts you to generate an **App-Level Token**. Give it the
   `connections:write` scope and generate it.
3. Copy the token (starts with `xapp-`) — this is your `SLACK_APP_TOKEN`.

## Step 4: Enable the Events API

1. Go to **Event Subscriptions** → toggle **Enable Events** on.
2. Under **Subscribe to bot events**, add `message.channels` (and
   `message.im` if you also want DMs).
3. Save changes and **reinstall the app** if prompted.

## Step 5: Create the `/hello` Slash Command

1. Go to **Slash Commands** → **Create New Command**.
2. Command: `/hello`
3. Request URL: since we're using Socket Mode, this field isn't actually
   hit — enter any placeholder like `https://example.com/slack/events`.
4. Short description: "Say hello to the bot".
5. Save.

## Step 6: Get Your Signing Secret

Go to **Basic Information** → **App Credentials** → copy the
**Signing Secret** — this is your `SLACK_SIGNING_SECRET`.

## Step 7: Install Node.js and the Project

Install Node.js (v18+) from https://nodejs.org if you haven't already.

```bash
# from inside the slack-bot/ folder
npm install
```

## Step 8: Configure Environment Variables

```bash
cp .env.example .env
```

Then edit `.env` and paste in your three tokens:

```
SLACK_BOT_TOKEN=xoxb-...
SLACK_SIGNING_SECRET=...
SLACK_APP_TOKEN=xapp-...
```

## Step 9: Run the Bot

```bash
npm start
```

You should see:
```
⚡️ Slack bot is running (Socket Mode)!
```

## Step 10: Try It Out

1. Invite the bot to a channel: `/invite @Exercise Bot`
2. Type `hello` in the channel → the bot should reply.
3. Type `/hello` → the bot should respond with a greeting visible to the
   channel.
4. Check your terminal — every message should be logged, e.g.:
   ```
   [LOG] channel=C0123ABC user=U0456DEF text="hello there"
   ```

## Alternate: Classic HTTP Events API (instead of Socket Mode)

If you'd rather follow the original exercise exactly (subscribing a public
Request URL instead of Socket Mode):

1. Skip Step 3 above (Socket Mode).
2. Run `ngrok http 3000` and use the generated URL + `/slack/events` as your
   Request URL in **Event Subscriptions** and **Slash Commands**.
3. In `bot.js`, change the `App` config to:
   ```js
   const app = new App({
     token: process.env.SLACK_BOT_TOKEN,
     signingSecret: process.env.SLACK_SIGNING_SECRET,
     // no socketMode / appToken
   });
   ```
4. Run with `npm start` — Bolt will listen on port 3000 by default.

## Project Structure

```
slack-bot/
├── bot.js            # Bot logic: command handler + message listener
├── package.json      # Dependencies and start script
├── .env.example       # Template for required credentials
└── README.md          # This file
```

## Resources

- Slack API Documentation: https://api.slack.com
- Bolt for JavaScript: https://slack.dev/bolt-js/tutorial/getting-started
- Events API Guide: https://api.slack.com/apis/connections/events-api
