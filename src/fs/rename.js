import fs from 'fs/promises';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');
const wrongFilePath = path.join(_dirname, 'wrongFilename.txt');
const properFileName = 'properFilename.md'
const properFilePath = path.join(_dirname, properFileName);

const rename = async () => {
  try {
    const properFile = (await fs.readdir(_dirname)).find((fileName) => fileName === properFileName);
    if (properFile) throw '';
    await fs.rename(wrongFilePath, properFilePath);
  } catch {
    throw new Error('FS operation failed');
  }
};

await rename();
