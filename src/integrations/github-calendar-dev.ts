import type { AstroIntegration } from 'astro'
import { loadEnv } from 'vite'
import { join } from 'node:path'
import { githubContributionsResponse } from '../lib/github-contributions-response.ts'

// Serve the same function locally without requiring Netlify CLI or changing hosting.
export default function githubCalendarDev(): AstroIntegration {
  return {
    name: 'github-calendar-dev',
    hooks: {
      'astro:server:setup': ({ server }) => {
        const env = loadEnv(server.config.mode, server.config.root, '')
        server.middlewares.use(async (req, res, next) => {
          const url = new URL(req.url || '/', 'http://localhost')
          if (url.pathname !== '/.netlify/functions/github-contributions') return next()
          try {
            const response = await githubContributionsResponse(new Request(url, { method: req.method }), env, {
              cacheDirectory: join(server.config.root, '.astro', 'cache'),
            })
            res.writeHead(response.status, Object.fromEntries(response.headers))
            res.end(await response.text())
          } catch {
            res.writeHead(503, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
            res.end(JSON.stringify({ status: 'unavailable' }))
          }
        })
      },
    },
  }
}
