import fs from 'fs/promises';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'fileToRead.txt');

const read = async () => {
  try {
    const content = await(fs.readFile(filePath, 'utf-8'));
    console.log(content);
  } catch {
    throw new Error('FS operation failed');
  }
};

await read();
