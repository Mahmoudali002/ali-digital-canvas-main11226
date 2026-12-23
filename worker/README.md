# Contact form relay (Cloudflare Worker → Telegram)

The contact form posts JSON here; this Worker validates it and delivers it to
Telegram. The bot token is a Worker secret, so it never reaches the browser.

## Deploy

```bash
cd worker
export CLOUDFLARE_API_TOKEN=...        # Workers Scripts: Edit
npx wrangler secret put TELEGRAM_BOT_TOKEN   # paste the token from @BotFather
# set TELEGRAM_CHAT_ID in wrangler.toml once the bot has a chat, then:
npx wrangler deploy
```

Copy the printed `https://mahmoud-portfolio-contact.<account>.workers.dev` URL
and build the site with `VITE_CONTACT_ENDPOINT` set to it:

```bash
VITE_CONTACT_ENDPOINT=https://...workers.dev npm run build
```

## Test

```bash
curl -s -X POST "$ENDPOINT" -H 'Content-Type: application/json' \
  -H 'Origin: https://mahmoudali002.github.io' \
  -d '{"fullName":"Test","email":"t@example.com","subject":"Test","message":"Hello from curl, checking delivery.","startedAt":1}'
```
