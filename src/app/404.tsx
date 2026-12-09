import { createFileRoute } from '@tanstack/react-router';

import { NotFound } from '@/components/shared/NotFound/NotFound';
import { pageTitle } from '@/utils/seo';

// The build saves this page as `404.html`, which the host serves for unknown URLs.
// See docs/decisions/012-deploy-with-github-actions-and-wrangler.md
export const Route = createFileRoute('/404')({
  head: () => ({
    meta: [{ title: pageTitle('Page not found') }, { name: 'robots', content: 'noindex' }],
  }),
  component: NotFound,
});
