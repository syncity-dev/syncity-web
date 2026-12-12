import { createRouter } from '@tanstack/react-router';
import { z } from 'zod';

import { routeTree } from './routeTree.gen';

// Skips Zod's `Function('')` check, which our CSP blocks (decision 015).
z.config({ jitless: true });

export function getRouter() {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
  });

  return router;
}
