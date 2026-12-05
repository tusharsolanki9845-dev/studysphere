import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import { test } from 'node:test';
import { createCorsMiddleware } from '../src/server/cors';

test('allows configured site origins and rejects other CORS preflights', async () => {
  const app = express();
  app.use(createCorsMiddleware('https://studysphere.pages.dev, https://study.example'));
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Expected the test server to have a TCP address.');
    }
    const endpoint = `http://127.0.0.1:${address.port}/api/health`;

    const allowed = await fetch(endpoint, {
      headers: { Origin: 'https://studysphere.pages.dev' },
    });
    assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://studysphere.pages.dev');
    assert.match(allowed.headers.get('vary') ?? '', /Origin/i);

    const preflight = await fetch(endpoint, {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://study.example',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'content-type',
      },
    });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get('access-control-allow-origin'), 'https://study.example');
    assert.equal(preflight.headers.get('access-control-allow-methods'), 'GET, POST, OPTIONS');
    assert.equal(preflight.headers.get('access-control-allow-headers'), 'Content-Type');

    const rejected = await fetch(endpoint, {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://untrusted.example',
        'Access-Control-Request-Method': 'POST',
      },
    });
    assert.equal(rejected.status, 403);
    assert.equal(rejected.headers.get('access-control-allow-origin'), null);
  } finally {
    const closed = once(server, 'close');
    server.close();
    await closed;
  }
});
