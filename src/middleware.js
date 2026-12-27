import { closedPage, closedStatus } from './lib/closed-pages.js';

export function onRequest(context, next) {
  const status = closedStatus(context.routePattern);
  if (!status) return next();
  return new Response(closedPage(status), { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
