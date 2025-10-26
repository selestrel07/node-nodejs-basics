import { fork } from 'child_process';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'script.js');

const spawnChildProcess = async (args) => {
  const childProcess = fork(filePath, args, {
    stdio: ['pipe', 'pipe', 'inherit', 'ipc']
  });

  process.stdin.pipe(childProcess.stdin);
  childProcess.stdout.pipe(process.stdout);
};

// Put your arguments in function call to test this functionality
spawnChildProcess(['someArgument1', 'someArgument2', 'someArgument3']);
