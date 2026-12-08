import express, { type NextFunction, type Request, type Response } from 'express';
import { handleApi } from '../api/handler';
import { catalogStore } from './store';

/**
 * Thin Express adapter around the runtime-neutral API handler, so the Node
 * server and the Cloudflare Worker serve identical behaviour.
 */
export function createApiRouter(): express.Router {
  const router = express.Router();

  router.use(async (req: Request, res: Response, next: NextFunction) => {
    try {
      const proto = req.protocol;
      const host = req.get('host') ?? 'localhost';
      const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (typeof v === 'string') headers.set(k, v);
      }
      const request = new Request(`${proto}://${host}/api${req.url}`, {
        method: req.method,
        headers,
        body: hasBody ? JSON.stringify(req.body ?? {}) : undefined,
      });

      const cfIp = req.headers['cf-connecting-ip'];
      const ip =
        (process.env.TRUST_CLOUDFLARE === 'true' && typeof cfIp === 'string' && cfIp) || req.ip || 'unknown';

      const response = await handleApi(
        request,
        catalogStore,
        { adminToken: process.env.ADMIN_TOKEN },
        ip
      );

      res.status(response.status);
      response.headers.forEach((value, key) => res.setHeader(key, value));
      res.send(await response.text());
    } catch (err) {
      next(err);
    }
  });

  return router;
}
