import { githubContributionsResponse } from '../../src/lib/github-contributions-response.ts'

export default (request: Request) => githubContributionsResponse(request, process.env)
