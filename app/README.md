# WORLCORE AMBUSH
Black-and-gold market intelligence dashboard for viewing TradingView/Bybit alerts.

**Alert-only starter:** it does not connect to exchange accounts, store API keys, submit orders, or move funds.

## Local setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set a long random `ALERT_WEBHOOK_SECRET`.
4. Run `npm run dev`; open http://localhost:3000.

## Test the receiver
```bash
curl -X POST http://localhost:3000/api/alerts \
  -H 'Content-Type: application/json' \
  -H 'x-alert-secret: replace-with-a-long-random-secret' \
  -d '{"exchange":"BYBIT","ticker":"BTCUSDT","price":"92000","message":"Demo alert"}'
```
It validates and logs the event, then returns HTTP 202. This starter does not persist alerts; serverless logs are not a database.

## TradingView JSON alert body
```json
{"exchange":"{{exchange}}","ticker":"{{ticker}}","price":"{{close}}","message":"TradingView alert"}
```
Configure TradingView to send to your own endpoint, `https://YOUR-DEPLOYMENT.vercel.app/api/alerts`, using a secret mechanism supported by your alert configuration. A Bybit-provided webhook URL is a separate destination. Never commit private webhook URLs, API keys, wallet seed phrases, or passwords. Regenerate a webhook URL if it has been exposed.

## Deploy
Import this repository into Vercel, use the Next.js preset, add `ALERT_WEBHOOK_SECRET` under Project Settings → Environment Variables, then deploy. Do not commit `.env.local`.

No live execution or investment recommendations.
