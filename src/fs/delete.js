import fs from 'fs/promises';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'fileToRemove.txt');

const remove = async () => {
  try {
    await fs.rm(filePath);
  } catch {
    throw new Error('FS operation failed');
  }
};

await remove();
