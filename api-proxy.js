// Vercel / Netlify serverless-compatible proxy
import fetch from 'node-fetch';

export default async function handler(req, res) {
  const upstream = 'http://s2.myradiostream.com:8970/;';
  try {
    const response = await fetch(upstream, { method: 'GET' });
    if (!response.ok) {
      res.status(502).send('Upstream stream unavailable');
      return;
    }
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Access-Control-Allow-Origin', '*');
    // stream the body
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).send('Proxy error');
  }
}
