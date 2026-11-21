import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serverProc = spawn('node', ['server/server.js'], {
  cwd: __dirname,
  stdio: ['ignore', 'pipe', 'pipe']
});

let started = false;

serverProc.stdout.on('data', async (chunk) => {
  const str = chunk.toString();
  process.stdout.write(str);
  if (str.includes('Portfolio backend running') && !started) {
    started = true;
    console.log('\n🚀 Server detected ready! Running tests in same process context...\n');
    const testProc = spawn('node', ['test-suite.js'], {
      cwd: __dirname,
      stdio: 'inherit'
    });

    testProc.on('exit', (code) => {
      serverProc.kill();
      process.exit(code || 0);
    });
  }
});

serverProc.stderr.on('data', (chunk) => {
  process.stderr.write(chunk.toString());
});

serverProc.on('exit', (code) => {
  if (!started) {
    console.error('Server exited prematurely with code:', code);
    process.exit(1);
  }
});
