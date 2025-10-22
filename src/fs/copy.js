import fs from 'fs/promises';
import path from 'path';

const folderPath = path.join(import.meta.dirname, 'files1');
const newFolderPath = path.join(import.meta.dirname, 'files_copy');

const isFile = async (fileName) => (await fs.lstat(fileName)).isFile();

const copyContent = async (from, to) => {
  (await fs.readdir(from)).forEach(async (entity) => {
    const fromEntityPath = path.join(from, entity);
    const toEntityPath = path.join(to, entity);
    if (await isFile(fromEntityPath)) {
      await fs.copyFile(fromEntityPath, toEntityPath);
    } else {
      await fs.mkdir(toEntityPath);
      await copyContent(fromEntityPath, toEntityPath);
    }
  })
}

const copy = async () => {
  try {
    await fs.access(folderPath);
    await fs.mkdir(newFolderPath);
    await copyContent(folderPath, newFolderPath);
  } catch (err) {
    throw new Error('FS operation failed');
  }
};

await copy();
