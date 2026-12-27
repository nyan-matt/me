// Some bulk collectors are classified as general or social crawlers.
const bulkCollector = /\b(?:Amazonbot|Bytespider|CCBot|ClaudeBot|GPTBot|meta-externalagent)\b/i

export default function blockAiCrawlers(request) {
  const category = request.headers.get('netlify-agent-category')
  const agent = request.headers.get('user-agent') || ''

  if (category === 'crawler;ai' || bulkCollector.test(agent)) {
    return new Response('Forbidden', {
      status: 403,
      headers: { 'Cache-Control': 'no-store' },
    })
  }
}

export const config = {
  path: '/*',
  excludedPath: ['/robots.txt', '/assets/moflo/*'],
  // Skip ordinary browsers, link previews and user-initiated AI requests.
  header: { 'netlify-agent-category': '^(crawler|tooling|other)(;|$)' },
}
