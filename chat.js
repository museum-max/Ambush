// Vercel serverless function: POST /api/chat
// AI_GATEWAY_API_KEY must be configured as a server-side environment variable.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.AI_GATEWAY_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server is missing AI_GATEWAY_API_KEY.' });
  }

  const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = incoming
    .filter((m) => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string')
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

  if (!messages.length || !messages.some((m) => m.role === 'user')) {
    return res.status(400).json({ error: 'Send at least one user message.' });
  }

  try {
    const upstream = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-6-astra',
        stream: true,
        messages: [
          { role: 'system', content: 'You are WORLCORE AI, a helpful assistant for the WORLCORE AMBUSH prototype. Never ask for wallet seed phrases, private keys, or passwords. Do not initiate or recommend blockchain transactions.' },
          ...messages
        ]
      })
    });

    if (!upstream.ok) {
      const detail = await upstream.text();
      return res.status(upstream.status).json({ error: `AI Gateway error (${upstream.status}): ${detail.slice(0, 500)}` });
    }

    res.status(200);
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    if (upstream.body) {
      const reader = upstream.body.getReader();
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          if (!res.write(Buffer.from(value))) {
            await new Promise((resolve) => res.once('drain', resolve));
          }
        }
      } finally {
        reader.releaseLock();
      }
    }
    return res.end();
  } catch (error) {
    if (!res.headersSent) return res.status(500).json({ error: 'Unable to reach AI Gateway.' });
    return res.end();
  }
}
