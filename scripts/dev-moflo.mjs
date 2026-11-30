import { access } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const sourceDir = resolve(process.argv[2] || fileURLToPath(new URL('../../ui-studio-shots/', import.meta.url)))
const vite = join(sourceDir, 'node_modules/vite/bin/vite.js')

try {
  await access(join(sourceDir, 'viewer/index.html'))
  await access(vite)
} catch {
  console.error(`Moflo's source and installed dependencies are required at ${sourceDir}.`)
  console.error('Use npm run dev:moflo -- /path/to/ui-studio-shots to select another checkout.')
  process.exit(1)
}

console.log('Starting the local Moflo viewer at http://localhost:5187/viewer/.')
console.log('Keep this running alongside the portfolio dev server. Stop it with Ctrl+C.')
const child = spawn(process.execPath, [vite, '--host', 'localhost', '--port', '5187', '--strictPort'], {
  cwd: sourceDir,
  stdio: 'inherit',
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal))
}
child.on('error', (error) => {
  console.error(error.message)
  process.exitCode = 1
})
child.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal === 'SIGINT' || signal === 'SIGTERM' ? 0 : 1)
})
