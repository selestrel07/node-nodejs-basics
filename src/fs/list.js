import fs from 'fs/promises';
import path from 'path';

const _dirname = path.join(import.meta.dirname, 'files');

const isFile = async (fileName) => (await fs.lstat(fileName)).isFile();

const print = async (dirPath) => {
  (await fs.readdir(dirPath)).forEach(async (entityName) => {
    const entityPath = path.join(dirPath, entityName)
    if (await isFile(entityPath)) {
      console.log(entityName);
    } else {
      print(entityPath);
    }
  });
}

const list = async () => {
  try {
    print(_dirname);
  } catch {
    throw new Error('FS operation failed');
  }
};

await list();
