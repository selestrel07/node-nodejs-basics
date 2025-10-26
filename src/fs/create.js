import fs from 'fs/promises';
import path from 'path';

const fileContent = 'I am fresh and young';
const filePath = path.join(import.meta.dirname, 'files', 'fresh.txt');

const create = async () => {
  let file;
  try {
    file = await fs.open(filePath, 'wx');
    await file.write(fileContent);
  } catch {
    throw new Error('FS operation failed');
  } finally {
    if (file) await file.close();
  }
};

await create();
