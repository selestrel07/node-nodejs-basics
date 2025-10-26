import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const _dirname = path.join(import.meta.dirname, 'files');
const filePath = path.join(_dirname, 'fileToCompress.txt');
const archivePath = path.join(_dirname, 'archive.gz');

const compress = async () => {
  const gzip = zlib.createGzip();
  const readStream = fs.createReadStream(filePath);
  const writeStream = fs.createWriteStream(archivePath);

  readStream.pipe(gzip).pipe(writeStream);
};

await compress();
