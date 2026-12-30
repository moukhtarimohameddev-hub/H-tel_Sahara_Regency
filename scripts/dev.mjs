import { spawn } from 'node:child_process';
import path from 'node:path';

/**
 * Portable Next.js dev launcher that accepts both Next.js flags (-p/-H)
 * and Vite-style flags (--port=/--host=) passed by hosting environments.
 */
const rawArgs = process.argv.slice(2);
let port = process.env.PORT || '3000';
let host = '0.0.0.0';

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];
  if (arg === '-p' || arg === '--port') {
    port = rawArgs[i + 1] ?? port;
    i += 1;
  } else if (arg.startsWith('--port=')) {
    port = arg.slice('--port='.length);
  } else if (arg === '-H' || arg === '--host' || arg === '--hostname') {
    host = rawArgs[i + 1] ?? host;
    i += 1;
  } else if (arg.startsWith('--host=')) {
    host = arg.slice('--host='.length);
  } else if (arg.startsWith('--hostname=')) {
    host = arg.slice('--hostname='.length);
  }
}

const nextBin = path.resolve(process.cwd(), 'node_modules/.bin/next');
const child = spawn(nextBin, ['dev', '-p', String(port), '-H', String(host)], {
  stdio: 'inherit',
  env: { ...process.env },
});

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGINT', () => forwardSignal('SIGINT'));
process.on('SIGTERM', () => forwardSignal('SIGTERM'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
