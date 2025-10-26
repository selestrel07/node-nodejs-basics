import os from 'os';
import path from 'path';
import { Worker } from 'worker_threads';

const workerFilePath = path.join(import.meta.dirname, 'worker.js');

const createWorker = (n) => {
  return new Promise((res) => {
    const worker = new Worker(workerFilePath, {
      workerData: n + 10
    });

    const cleanUpWorker = () => {
      worker.removeAllListeners();
      worker.terminate();
    }

    worker.on('message', (message) => {
      res({status: 'resolved', data: message});
      cleanUpWorker();
    });
    worker.on('error', () => {
      res({status: 'error', data: null});
      cleanUpWorker();
    });
    worker.on('exit', (code) => {
      if (code !== 0) {
        res({status: 'error', data: null});
      }
    });
  });
}

const performCalculations = async () => {
  const coresCount = os.cpus().length;
  const promises = [];
  for (let i = 0; i < coresCount; i++) {
    promises.push(createWorker(i));
  }
  console.log(await Promise.all(promises));
};

await performCalculations();
