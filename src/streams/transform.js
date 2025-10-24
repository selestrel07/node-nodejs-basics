import { Transform } from 'stream';

const reverseTransform = new Transform({
  transform(chunk, encoding, callback) {
    const data = chunk.toString().split('');
    data.reverse();

    this.push(`${data.join('')}\n`);


    callback();
  }
});

const transform = async () => {
  process.stdin.pipe(reverseTransform).pipe(process.stdout);
};

await transform();
