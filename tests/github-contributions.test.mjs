import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { getGitHubContributions, getCombinedGitHubContributions, combineGitHubContributions, getGitHubAccounts } from '../src/lib/github-contributions.ts'
import { githubContributionsResponse } from '../src/lib/github-contributions-response.ts'
import { contributionDayLabel, calendarMonths } from '../src/lib/github-calendar-view.ts'

const calendar = {
  totalContributions: 3,
  weeks: [{ contributionDays: [
    { date: '2026-12-05', weekday: 6, contributionCount: 3, contributionLevel: 'FOURTH_QUARTILE' },
  ] }],
}
const payload = (login = 'example') => ({
  data: { user: { login, contributionsCollection: { contributionCalendar: calendar } } },
})
async function options(t) {
  const cacheDirectory = await mkdtemp(join(tmpdir(), 'github-calendar-'))
  t.after(() => rm(cacheDirectory, { recursive: true, force: true }))
  return { login: 'example', token: 'test-token-not-a-secret', cacheDirectory }
}
const response = (body, status = 200) => new Response(JSON.stringify(body), { status })

test('missing configuration does not call GitHub', async (t) => {
  const opts = await options(t)
  for (const overrides of [{ token: '' }, { login: '' }, { login: '../invalid' }]) {
    const result = await getGitHubContributions({ ...opts, ...overrides, fetcher: () => assert.fail('unexpected request') })
    assert.equal(result.status, 'unconfigured')
    assert.equal(result.calendar, null)
  }
})

test('fetches the requested account, then caches only the contribution snapshot', async (t) => {
  const opts = await options(t)
  const result = await getGitHubContributions({ ...opts, fetcher: async (url, init) => {
    assert.equal(url, 'https://api.github.com/graphql')
    assert.equal(init.headers.Authorization, `Bearer ${opts.token}`)
    assert.deepEqual(JSON.parse(init.body).variables, { login: 'example' })
    assert.ok(init.signal instanceof AbortSignal)
    return response(payload())
  } })
  assert.equal(result.status, 'ready')
  assert.deepEqual(result.calendar, calendar)
  const raw = await readFile(join(opts.cacheDirectory, 'github-contributions-example.json'), 'utf8')
  assert.equal(raw.includes(opts.token), false)
  assert.equal(JSON.stringify(result).includes(opts.token), false)
  const cached = await getGitHubContributions({ ...opts, login: 'EXAMPLE', fetcher: () => assert.fail('fresh cache should be used') })
  assert.deepEqual(cached, result)
})

test('expired or bypassed caches refresh; failed refreshes preserve the last success', async (t) => {
  const opts = await options(t)
  const saved = { login: 'example', fetchedAt: '2020-01-01T00:00:00.000Z', calendar }
  const path = join(opts.cacheDirectory, 'github-contributions-example.json')
  await writeFile(path, JSON.stringify(saved))
  const stale = await getGitHubContributions({ ...opts, fetcher: async () => { throw new Error('offline') } })
  assert.equal(stale.status, 'stale')
  assert.equal(stale.fetchedAt, saved.fetchedAt)
  assert.deepEqual(stale.calendar, calendar)
  const fresh = await getGitHubContributions({ ...opts, fetcher: async () => response(payload()) })
  assert.equal(fresh.status, 'ready')
  assert.notEqual(fresh.fetchedAt, saved.fetchedAt)
  for (const overrides of [{ refresh: true }, { cacheSeconds: 0 }]) {
    let called = false
    await getGitHubContributions({ ...opts, ...overrides, fetcher: async () => { called = true; return response(payload()) } })
    assert.equal(called, true)
  }
})

test('HTTP, GraphQL, malformed data, and network failures yield a safe empty state', async (t) => {
  const opts = await options(t)
  for (const fetcher of [
    async () => response({ message: opts.token }, 401),
    async () => response({ ...payload(), errors: [{ message: opts.token }] }),
    async () => response({ data: { user: null } }),
    async () => response({ data: { user: { login: 'example', contributionsCollection: { contributionCalendar: { totalContributions: 1, weeks: [] } } } } }),
    async () => response(payload('different-account')),
    async () => new Response('not JSON'),
    async () => { throw new Error(opts.token) },
  ]) {
    const result = await getGitHubContributions({ ...opts, fetcher })
    assert.equal(result.status, 'unavailable')
    assert.equal(result.calendar, null)
    assert.equal(result.fetchedAt, null)
    assert.equal(JSON.stringify(result).includes(opts.token), false)
  }
})

test('invalid or wrong-account cache entries are ignored', async (t) => {
  const opts = await options(t)
  const path = join(opts.cacheDirectory, 'github-contributions-example.json')
  for (const contents of ['{invalid', JSON.stringify({ login: 'another-user', calendar, fetchedAt: new Date().toISOString() })]) {
    await writeFile(path, contents)
    const result = await getGitHubContributions({ ...opts, fetcher: async () => response(payload()) })
    assert.equal(result.login, 'example')
    assert.equal(result.status, 'ready')
  }
})

test('an unwritable cache does not discard valid data, including an empty contribution year', async (t) => {
  const opts = await options(t)
  const cacheDirectory = join(opts.cacheDirectory, 'file-instead-of-directory')
  await writeFile(cacheDirectory, '')
  const body = payload()
  body.data.user.contributionsCollection.contributionCalendar = {
    totalContributions: 0,
    weeks: [{ contributionDays: [{ date: '2026-12-06', weekday: 0, contributionCount: 0, contributionLevel: 'NONE' }] }],
  }
  const result = await getGitHubContributions({ ...opts, cacheDirectory, fetcher: async () => response(body) })
  assert.equal(result.status, 'ready')
  assert.equal(result.calendar.totalContributions, 0)
})

const snapshot = (login, counts, status = 'ready') => ({
  login, status, fetchedAt: '2026-12-06T00:00:00.000Z',
  calendar: {
    totalContributions: counts.reduce((sum, count) => sum + count, 0),
    weeks: [{ contributionDays: counts.map((count, index) => ({
      date: `2026-12-0${index + 1}`, weekday: (index + 2) % 7,
      contributionCount: count, contributionLevel: count ? 'FOURTH_QUARTILE' : 'NONE',
    })) }],
  },
})

test('combines matching dates, totals and account breakdowns; scales colors from combined counts', () => {
  const result = combineGitHubContributions([
    snapshot('personal', [0, 1, 2, 3, 4]), snapshot('work', [0, 1, 2, 3, 4]),
  ])
  assert.equal(result.status, 'ready')
  assert.equal(result.calendar.totalContributions, 20)
  const days = result.calendar.weeks[0].contributionDays
  assert.deepEqual(days.map(day => day.contributionCount), [0, 2, 4, 6, 8])
  assert.deepEqual(days.map(day => day.contributionLevel), ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'])
  assert.deepEqual(days[4].accounts, [{ login: 'personal', count: 4 }, { login: 'work', count: 4 }])
  assert.equal(contributionDayLabel(days[4]), '8 contributions on December 5, 2026 · personal: 4 · work: 4')
})

test('aligns by date rather than array position and does not double-count duplicate accounts', () => {
  const work = snapshot('work', [4, 8])
  work.calendar.weeks[0].contributionDays.reverse()
  const result = combineGitHubContributions([snapshot('personal', [1, 2]), work, snapshot('PERSONAL', [1, 2])])
  assert.equal(result.accounts.length, 2)
  assert.deepEqual(result.calendar.weeks[0].contributionDays.map(day => day.contributionCount), [5, 10])
})

test('missing accounts or mismatched date ranges never become a complete combined calendar', () => {
  const first = snapshot('personal', [1, 2])
  for (const second of [
    { login: 'work', status: 'unavailable', calendar: null, fetchedAt: null },
    snapshot('work', [1]),
  ]) {
    const result = combineGitHubContributions([first, second])
    assert.equal(result.calendar, null)
    assert.equal(result.status, 'unavailable')
  }
  assert.equal(combineGitHubContributions([]).calendar, null)
  const stale = combineGitHubContributions([first, snapshot('work', [1, 2], 'stale')])
  assert.equal(stale.status, 'stale')
})

test('uses one explicit rolling date range across accounts and optional per-account credentials', async () => {
  const accounts = getGitHubAccounts({ GITHUB_TOKEN: 'primary-test', GITHUB_SECONDARY_TOKEN: 'secondary-test' })
  const calls = []
  const result = await getCombinedGitHubContributions({ accounts, cacheDirectory: null, now: new Date('2026-12-06T18:00:00Z'), fetcher: async (url, init) => {
    const variables = JSON.parse(init.body).variables
    calls.push({ variables, authorization: init.headers.Authorization })
    return response(payload(variables.login))
  } })
  assert.equal(result.calendar.totalContributions, 6)
  assert.deepEqual(calls.map(call => call.variables), [
    { login: 'nyan-matt', from: '2025-12-07T00:00:00.000Z', to: '2026-12-06T18:00:00.000Z' },
    { login: 'matthew-rea-tfs', from: '2025-12-07T00:00:00.000Z', to: '2026-12-06T18:00:00.000Z' },
  ])
  assert.deepEqual(calls.map(call => call.authorization), ['Bearer primary-test', 'Bearer secondary-test'])
  assert.equal(getGitHubAccounts({ GITHUB_TOKEN: 'shared-test' })[1].token, 'shared-test')
})

test('a cached calendar from a different date window is refreshed', async (t) => {
  const opts = await options(t)
  await writeFile(join(opts.cacheDirectory, 'github-contributions-example.json'), JSON.stringify({
    login: 'example', calendar, fetchedAt: new Date().toISOString(), from: '2025-12-06T00:00:00.000Z',
  }))
  let called = false
  await getGitHubContributions({ ...opts, from: '2025-12-07T00:00:00.000Z', fetcher: async () => { called = true; return response(payload()) } })
  assert.equal(called, true)
})

test('function caches successful combined data for 24 hours and only uses configured accounts', async () => {
  const token = 'never-return-this-test-token'
  const res = await githubContributionsResponse(new Request('https://example.com/.netlify/functions/github-contributions?login=someone-else'), { GITHUB_TOKEN: token }, {
    fetcher: async (url, init) => {
      const { login } = JSON.parse(init.body).variables
      assert.ok(['nyan-matt', 'matthew-rea-tfs'].includes(login))
      return response(payload(login))
    },
  })
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('Netlify-CDN-Cache-Control'), 'public, durable, max-age=86400')
  assert.equal(res.headers.get('Cache-Control'), 'public, max-age=0, must-revalidate')
  const body = await res.text()
  assert.equal(body.includes(token), false)
  assert.equal(JSON.parse(body).calendar.totalContributions, 6)
})

test('function failures and unsupported methods cannot cache incomplete or sensitive responses', async () => {
  const env = { GITHUB_TOKEN: 'test-token' }
  const bad = await githubContributionsResponse(new Request('https://example.com/api'), env, {
    fetcher: async (url, init) => {
      const { login } = JSON.parse(init.body).variables
      return login === 'nyan-matt' ? response(payload(login)) : response({ message: env.GITHUB_TOKEN }, 403)
    },
  })
  assert.equal(bad.status, 503)
  assert.equal(bad.headers.get('Netlify-CDN-Cache-Control'), 'no-store')
  assert.deepEqual(await bad.json(), { status: 'unavailable' })
  const post = await githubContributionsResponse(new Request('https://example.com/api', { method: 'POST' }), env, { fetcher: () => assert.fail('should not fetch') })
  assert.equal(post.status, 405)
  assert.equal(post.headers.get('Allow'), 'GET, HEAD')
  const head = await githubContributionsResponse(new Request('https://example.com/api', { method: 'HEAD' }), env, {
    fetcher: async (url, init) => response(payload(JSON.parse(init.body).variables.login)),
  })
  assert.equal(head.status, 200)
  assert.equal(await head.text(), '')
})

test('month labels fit partial weeks at both ends of the calendar', () => {
  const result = calendarMonths({ totalContributions: 0, weeks: [
    { contributionDays: [{ date: '2026-11-28' }] },
    { contributionDays: [{ date: '2026-12-01' }] },
    { contributionDays: [{ date: '2026-12-06' }] },
  ] })
  assert.deepEqual(result, [{ label: 'Dec', weekIndex: 1, span: 2 }])
})
