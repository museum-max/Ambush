# WORLCORE AMBUSH — AI Gateway starter

This starter contains:
- `index.html` — black-and-gold chat interface and a MetaMask **address-only** connect button.
- `api/chat.js` — server-side streaming proxy to Vercel AI Gateway.
- Model: `openai/gpt-6-astra`.

## Important security notes
- Never put `AI_GATEWAY_API_KEY` in `index.html`, browser JavaScript, GitHub, or a public repository.
- This wallet demo only reads the public account address. It does not sign messages or send transactions.
- Do not share your wallet recovery phrase or private key with anyone.

## Deploy to Vercel
1. Copy `index.html` to the project's public root as `index.html` (or rename it to `index.html` if deploying as a static site).
2. Copy `api/chat.js` into the project's `api/` folder.
3. In Vercel, open the correct project → Settings → Environment Variables.
4. Add `AI_GATEWAY_API_KEY` as a **secret environment variable** for Preview and Production. Do not put its value in source code.
5. Redeploy after adding the environment variable.
6. Open the deployed site and test a short prompt. The response should appear progressively.

## Local testing
Use a local server that supports Vercel functions (for example, Vercel CLI) rather than opening `index.html` directly with `file://`.
Set `AI_GATEWAY_API_KEY` in your local ignored `.env.local` file or use your linked Vercel environment. Do not commit `.env.local`.

## Notes
This is a starter integration, not a modification of an existing GitHub repository. It has not been deployed or live-tested because no repository/project workspace was connected in this chat.
