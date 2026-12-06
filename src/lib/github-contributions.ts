import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { z } from 'astro/zod'

const calendarSchema = z.object({
  totalContributions: z.number().int().nonnegative(),
  weeks: z.array(z.object({
    contributionDays: z.array(z.object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      weekday: z.number().int().min(0).max(6),
      contributionCount: z.number().int().nonnegative(),
      contributionLevel: z.enum([
        'NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE',
      ]),
    })).min(1).max(7),
  })).min(1).max(54),
})

const snapshotSchema = z.object({
  login: z.string(),
  fetchedAt: z.string().datetime(),
  from: z.string().optional(),
  calendar: calendarSchema,
})

export type GitHubContributionResult = {
  login: string | null
  calendar: z.infer<typeof calendarSchema> | null
  fetchedAt: string | null
  status: 'ready' | 'stale' | 'unavailable' | 'unconfigured'
}

type FetchOptions = {
  login?: string
  token?: string
  cacheSeconds?: number
  refresh?: boolean
  cacheDirectory?: string | null
  fetcher?: typeof fetch
  from?: string
  to?: string
}

// Server-only: used by Astro frontmatter and the Netlify Function.
export async function getGitHubContributions({
  login: rawLogin,
  token,
  cacheSeconds = 86400,
  refresh = false,
  cacheDirectory = join(process.cwd(), '.astro', 'cache'),
  fetcher = fetch,
  from,
  to,
}: FetchOptions): Promise<GitHubContributionResult> {
  const login = rawLogin?.trim() || null
  const empty = { login, calendar: null, fetchedAt: null }
  if (!login || !/^[a-z\d-]{1,39}$/i.test(login) || !token?.trim()) {
    console.warn('[GitHub calendar] Set GITHUB_LOGIN and GITHUB_TOKEN to enable contributions.')
    return { ...empty, status: 'unconfigured' }
  }

  const cachePath = cacheDirectory ? join(cacheDirectory, `github-contributions-${login.toLowerCase()}.json`) : null
  let cached: z.infer<typeof snapshotSchema> | null = null
  try {
    if (cachePath) {
      const snapshot = snapshotSchema.parse(JSON.parse(await readFile(cachePath, 'utf8')))
      if (snapshot.login.toLowerCase() === login.toLowerCase() && snapshot.from === from) cached = snapshot
    }
  } catch {
    // Missing or invalid caches can always be replaced by a successful request.
  }

  const ttl = Number.isFinite(cacheSeconds) && cacheSeconds >= 0 ? cacheSeconds : 86400
  const age = cached ? Date.now() - Date.parse(cached.fetchedAt) : Infinity
  if (!refresh && cached && age >= 0 && age < ttl * 1000) {
    return { ...cached, status: 'ready' }
  }

  try {
    const response = await fetcher('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token.trim()}`,
        'Content-Type': 'application/json',
        'User-Agent': 'matthewrea.com',
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        query: `query ContributionCalendar($login: String!, $from: DateTime, $to: DateTime) {
          user(login: $login) {
            login
            contributionsCollection(from: $from, to: $to) {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays { date weekday contributionCount contributionLevel }
                }
              }
            }
          }
        }`,
        variables: { login, from, to },
      }),
    })
    if (!response.ok) throw new Error('GitHub request failed')
    const payload = await response.json()
    if (payload.errors?.length) throw new Error('GitHub query failed')
    const snapshot = snapshotSchema.parse({
      login: payload.data?.user?.login,
      fetchedAt: new Date().toISOString(),
      ...(from ? { from } : {}),
      calendar: payload.data?.user?.contributionsCollection?.contributionCalendar,
    })
    if (snapshot.login.toLowerCase() !== login.toLowerCase()) {
      throw new Error('GitHub returned a different account')
    }
    try {
      if (cacheDirectory && cachePath) {
        await mkdir(cacheDirectory, { recursive: true })
        await writeFile(cachePath, JSON.stringify(snapshot))
      }
    } catch {
      // A read-only cache must not discard a successful response.
    }
    return { ...snapshot, status: 'ready' }
  } catch {
    // Do not render API errors or credentials into a public page or build log.
    console.warn(`[GitHub calendar] Unable to refresh contributions; ${cached ? 'using the last saved calendar' : 'showing the profile link'}.`)
    return cached ? { ...cached, status: 'stale' } : { ...empty, status: 'unavailable' }
  }
}

export type GitHubAccount = { login: string; token?: string }

export function getGitHubAccounts(env: Record<string, string | undefined>): GitHubAccount[] {
  return [
    { login: env.GITHUB_LOGIN || 'nyan-matt', token: env.GITHUB_TOKEN },
    { login: env.GITHUB_SECONDARY_LOGIN || 'matthew-rea-tfs', token: env.GITHUB_SECONDARY_TOKEN || env.GITHUB_TOKEN },
  ]
}

export type CombinedContributionDay = z.infer<typeof calendarSchema>['weeks'][number]['contributionDays'][number] & {
  accounts: { login: string; count: number }[]
}

export type CombinedContributionResult = {
  accounts: { login: string; totalContributions: number | null }[]
  calendar: { totalContributions: number; weeks: { contributionDays: CombinedContributionDay[] }[] } | null
  fetchedAt: string | null
  status: GitHubContributionResult['status']
}

export function combineGitHubContributions(results: GitHubContributionResult[]): CombinedContributionResult {
  const unique = results.filter((result, index) =>
    results.findIndex((item) => item.login?.toLowerCase() === result.login?.toLowerCase()) === index,
  )
  const accounts = unique.map((result) => ({ login: result.login ?? '', totalContributions: result.calendar?.totalContributions ?? null }))
  const empty = { accounts, calendar: null, fetchedAt: null, status: 'unavailable' as const }
  // Never present one account's total as a complete combined calendar.
  if (!unique.length || unique.some((result) => !result.calendar || !result.fetchedAt)) return empty

  const calendars = unique.map((result) => result.calendar!)
  const dates = calendars[0].weeks.flatMap((week) => week.contributionDays.map((day) => day.date))
  const byAccount = calendars.map((calendar) => new Map(
    calendar.weeks.flatMap((week) => week.contributionDays.map((day) => [day.date, day] as const)),
  ))
  if (byAccount.some((days) => days.size !== dates.length || dates.some((date) => !days.has(date)))) return empty

  const weeks = calendars[0].weeks.map((week) => ({
    contributionDays: week.contributionDays.map((day) => {
      const counts = byAccount.map((days, index) => ({ login: accounts[index].login, count: days.get(day.date)!.contributionCount }))
      return { ...day, contributionCount: counts.reduce((total, item) => total + item.count, 0), accounts: counts }
    }),
  }))
  const days = weeks.flatMap((week) => week.contributionDays)
  const maximum = Math.max(1, ...days.map((day) => day.contributionCount))
  const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'] as const
  // Scale the combined daily counts, rather than adding account-relative color buckets.
  for (const day of days) day.contributionLevel = levels[Math.ceil(day.contributionCount / maximum * 4)]
  return {
    accounts,
    calendar: { totalContributions: days.reduce((total, day) => total + day.contributionCount, 0), weeks },
    fetchedAt: unique.map((result) => result.fetchedAt!).sort()[0],
    status: unique.some((result) => result.status === 'stale') ? 'stale' : 'ready',
  }
}

export async function getCombinedGitHubContributions({
  accounts,
  now = new Date(),
  ...options
}: Omit<FetchOptions, 'login' | 'token' | 'from' | 'to'> & { accounts: GitHubAccount[]; now?: Date }): Promise<CombinedContributionResult> {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  start.setUTCDate(start.getUTCDate() - 364)
  const unique = accounts.filter((account, index) =>
    accounts.findIndex((item) => item.login.trim().toLowerCase() === account.login.trim().toLowerCase()) === index,
  )
  const results = await Promise.all(unique.map((account) => getGitHubContributions({
    ...options, ...account, from: start.toISOString(), to: now.toISOString(),
  })))
  return combineGitHubContributions(results)
}
