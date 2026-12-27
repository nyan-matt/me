// Netlify enforces the limit before invocation. Continue to Astro's static
// files without fetching or rewriting the response.
export default function limitContent() {
  return
}

export const config = {
  // One rule for the three section indexes and all their nested pages.
  path: '/(work|blog|tags){/*}?',
  rateLimit: {
    windowLimit: 60,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
}
