import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import block, { config as blocker } from '../netlify/edge-functions/block-ai-crawlers.js'
import limit, { config as limiter } from '../netlify/edge-functions/limit-content.js'

const collectors = ['Amazonbot', 'Bytespider', 'CCBot', 'ClaudeBot', 'GPTBot', 'meta-externalagent']
const categoryMatch = new RegExp(blocker.header['netlify-agent-category'])

function visit(category, agent) {
  if (!categoryMatch.test(category)) return
  return block(new Request('https://example.org/work/', {
    headers: { 'netlify-agent-category': category, 'user-agent': agent },
  }))
}

test('robots.txt opts out of training while allowing other crawlers', () => {
  const robots = readFileSync(new URL('../static/robots.txt', import.meta.url), 'utf8')
  const [restricted, general] = robots.trim().split(/\n\n/)
  for (const agent of [...collectors, 'Applebot-Extended', 'Google-Extended']) {
    assert.ok(restricted.split('\n').includes(`User-agent: ${agent}`))
  }
  assert.match(restricted, /Disallow: \/$/)
  assert.equal(general, 'User-agent: *\nAllow: /')
})

test('bulk AI crawlers and named collectors get uncached denials', () => {
  assert.equal(visit('crawler;ai', 'NewCrawler/1.0').status, 403)
  for (const agent of collectors) {
    const response = visit('crawler;general', `Mozilla/5.0 (compatible; ${agent.toLowerCase()}/1.0)`)
    assert.equal(response.status, 403)
    assert.equal(response.headers.get('cache-control'), 'no-store')
  }
  assert.equal(visit('crawler;social', 'meta-externalagent/1.1').status, 403)
})

test('search indexing, social previews and interactive browsing pass through', () => {
  for (const [category, agent] of [
    ['browser', 'Mozilla/5.0'],
    ['crawler;general', 'Googlebot/2.1'],
    ['crawler;general', 'bingbot/2.0'],
    ['crawler;social', 'LinkedInBot/1.0'],
    ['page-preview;general', 'Slackbot-LinkExpanding 1.0'],
    ['ai-agent;user', 'ChatGPT-User/1.0'],
    ['tooling;monitoring', 'Pingdom'],
    ['other', 'NotGPTBot/1.0'],
  ]) assert.equal(visit(category, agent), undefined, agent)
})

test('Netlify limits page traffic by IP and domain and serves normal requests unchanged', () => {
  assert.deepEqual(limiter.rateLimit, {
    windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'],
  })
  assert.equal(limit(), undefined)
  assert.equal(blocker.path, '/*')
  assert.deepEqual(blocker.excludedPath, ['/robots.txt', '/assets/moflo/*'])
})

test('rate limit covers indexes and nested content only', {
  skip: typeof URLPattern === 'undefined' && 'URLPattern requires Node 24 as pinned in .nvmrc',
}, () => {
  const pages = new URLPattern({ pathname: limiter.path })
  for (const pathname of ['/work', '/work/moflo/', '/blog/', '/blog/page/2/', '/tags/design/']) {
    assert.ok(pages.test({ pathname }), pathname)
  }
  for (const pathname of ['/', '/workshop/', '/contact/', '/robots.txt', '/assets/moflo/demo.moflo.json',
    '/assets/letter-rush/round.mp4', '/img/card.webp', '/_astro/script.js', '/.netlify/functions/github-contributions']) {
    assert.ok(!pages.test({ pathname }), pathname)
  }
})
