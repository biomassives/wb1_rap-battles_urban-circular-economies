// Pages that asked for money or offered NFTs. Closed 2026-12-26; the files stay in src/pages, so nothing is lost.
// Names are route patterns (file paths under src/pages), not URLs, so odd spellings of a URL cannot slip past.
export const CLOSED = new Set([
  '/invest', '/airdrops', '/nft-gallery', '/nft-gallery/[id]', '/track/[id]', '/collector-card',
  '/record-nft-simple', '/record-nft-simple-v110', '/rap-battle-nft-v110',
  '/kakuma', '/nairobi-youth', // both have a contribution form
]);

/** 410 for a closed page, 404 for an address that is not a page (the old NFT detail page answered to every one), or 0. */
export function closedStatus(routePattern) {
  const route = String(routePattern).replace(/(.)\/+$/, '$1');
  if (route === '/[id]') return 404;
  return CLOSED.has(route) ? 410 : 0;
}

export const closedPage = (status) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<meta name="robots" content="noindex"><title>${status === 404 ? 'Page not found' : 'This page is closed'} | WorldBridger One</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#05070a;color:#fff;font:1.15rem/1.5 system-ui,sans-serif}main{max-width:32rem;padding:2rem}a{color:#00ff9c}</style></head>
<body><main><h1>${status === 404 ? 'Page not found' : 'This page is closed'}</h1>
<p>${status === 404 ? 'There is nothing at this address.' : 'WorldBridger One does not take investments or donations here, and does not sell NFTs.'}</p>
<p><a href="/">Go to the home page</a></p></main></body></html>`;
