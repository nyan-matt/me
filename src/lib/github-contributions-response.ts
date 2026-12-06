import { getCombinedGitHubContributions, getGitHubAccounts } from './github-contributions.ts'

export async function githubContributionsResponse(
  request: Request,
  env: Record<string, string | undefined>,
  options: { fetcher?: typeof fetch; cacheDirectory?: string | null } = {},
) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Netlify-CDN-Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  if (!['GET', 'HEAD'].includes(request.method)) {
    headers.set('Allow', 'GET, HEAD')
    return new Response(null, { status: 405, headers })
  }
  const result = await getCombinedGitHubContributions({
    accounts: getGitHubAccounts(env),
    // Netlify's CDN owns runtime caching; function filesystems are ephemeral.
    cacheDirectory: options.cacheDirectory ?? null,
    cacheSeconds: 86400,
    fetcher: options.fetcher,
  })
  if (result.status !== 'ready') {
    return new Response(request.method === 'HEAD' ? null : JSON.stringify({ status: 'unavailable' }), { status: 503, headers })
  }
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate')
  headers.set('Netlify-CDN-Cache-Control', 'public, durable, max-age=86400')
  return new Response(request.method === 'HEAD' ? null : JSON.stringify(result), { headers })
}
