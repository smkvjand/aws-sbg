import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let port = process.env.PORT || '3000';
let hostname = '0.0.0.0';

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg.startsWith('--port=')) {
    port = arg.split('=')[1] || port;
  } else if ((arg === '--port' || arg === '-p') && args[i + 1]) {
    port = args[i + 1];
    i += 1;
  } else if (arg.startsWith('--host=')) {
    hostname = arg.split('=')[1] || hostname;
  } else if ((arg === '--host' || arg === '-H') && args[i + 1]) {
    hostname = args[i + 1];
    i += 1;
  }
}

// Clear stale Next.js dev lock if present from an ungraceful stop
const lockPath = path.resolve(process.cwd(), '.next/dev/lock');
if (fs.existsSync(lockPath)) {
  try {
    fs.unlinkSync(lockPath);
  } catch {
    // Ignore if lock is actively held
  }
}

const nextBin = path.resolve(process.cwd(), 'node_modules/next/dist/bin/next');
const child = spawn(
  process.execPath,
  [nextBin, 'dev', '-p', String(port), '-H', hostname],
  {
    stdio: 'inherit',
    env: process.env,
  },
);

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGINT', () => forwardSignal('SIGINT'));
process.on('SIGTERM', () => forwardSignal('SIGTERM'));
process.on('SIGHUP', () => forwardSignal('SIGHUP'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
