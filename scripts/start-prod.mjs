import { spawn } from 'node:child_process'

const child = spawn(process.execPath, ['apps/server/src/index.ts'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
    SERVE_WEB: 'true',
  },
})

child.on('exit', (code) => {
  process.exit(code ?? 0)
})

process.on('SIGINT', () => child.kill('SIGINT'))
process.on('SIGTERM', () => child.kill('SIGTERM'))
