import fs from 'fs';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'fileToWrite.txt');

const write = async () => {
  const writeStream = fs.createWriteStream(filePath, { encoding: 'utf-8' });
  process.stdin.pipe(writeStream);

  process.stdin.on('end', () => {
    writeStream.end();
  })
};

await write();
