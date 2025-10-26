import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'fileToCalculateHashFor.txt');


const calculateHash = async () => {
  const readStream = fs.createReadStream(filePath);
  const hash = crypto.createHash('sha256');

  readStream.on('data', (chunk) => {
    hash.update(chunk);
  });

  readStream.on('end', () => {
    process.stdout.write(hash.digest('hex'));
    process.stdout.write('\n');
    process.stdout.end();
  });

};

await calculateHash();
