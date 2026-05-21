import { spawn } from 'node:child_process';

const child = spawn('vercel', ['dev', ...process.argv.slice(2)], {
  env: {
    ...process.env,
    VERCEL_TS_CONFIG_ENABLED: process.env.VERCEL_TS_CONFIG_ENABLED ?? '1',
  },
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 1);
});
