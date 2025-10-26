import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'fileToCompress.txt');
const archivePath = path.join(_dirname, 'archive.gz');

const decompress = async () => {
  const gunzip = zlib.createGunzip();
  const readStream = fs.createReadStream(archivePath);
  const writeStream = fs.createWriteStream(filePath);

  readStream.pipe(gunzip).pipe(writeStream);
};

await decompress();
