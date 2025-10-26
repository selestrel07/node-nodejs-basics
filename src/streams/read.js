import fs from 'fs';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'fileToRead.txt');

const read = async () => {
  const readStream = fs.createReadStream(filePath, { encoding: 'utf-8' });

  readStream.on('data', (chunk) => {
    process.stdout.write(chunk);
  });

  readStream.on('error', (err) => {
    console.error('Stream error:', err.message);
  });

  readStream.on('end', () => {
    process.stdout.write('\n');
    process.stdout.end();
  })
}

await read();
