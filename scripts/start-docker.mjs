import { spawnSync } from 'node:child_process';

const engine = spawnSync('docker', ['info', '--format', '{{.ServerVersion}}'], {
  stdio: 'ignore',
  timeout: 5000
});

if (engine.error?.code === 'ENOENT') {
  console.error('Docker CLI was not found. Install Docker with Compose and run npm start again.');
  process.exit(1);
}

if (engine.status !== 0) {
  console.log('Docker Engine is unavailable. Starting Docker Desktop...');
  const desktop = spawnSync('docker', ['desktop', 'start', '--timeout', '120'], { stdio: 'inherit' });
  if (desktop.status !== 0) {
    console.error('Could not start Docker Desktop. Start your Docker Engine and run npm start again.');
    process.exit(desktop.status ?? 1);
  }
}

const compose = spawnSync('docker', ['compose', 'up', '--build', '--wait'], { stdio: 'inherit' });
if (compose.error) console.error(compose.error.message);
process.exitCode = compose.status ?? 1;
