const fs = require('fs');
const zlib = require('zlib');

function cleanBrFlower(inputPath, outputPath) {
  const buf = fs.readFileSync(inputPath);
  let pos = 8;
  let width, height, bitDepth, colorType;
  const idatChunks = [];

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    if (type === 'IHDR') {
      width = buf.readUInt32BE(pos + 8);
      height = buf.readUInt32BE(pos + 12);
      bitDepth = buf[pos + 16];
      colorType = buf[pos + 17];
    } else if (type === 'IDAT') {
      idatChunks.push(buf.subarray(pos + 8, pos + 8 + len));
    } else if (type === 'IEND') {
      break;
    }
    pos += 12 + len;
  }

  const decompressed = zlib.inflateSync(Buffer.concat(idatChunks));
  const bytesPerPixel = 4;
  const stride = 1 + width * bytesPerPixel;
  const reconstructed = Buffer.alloc(decompressed.length);

  for (let y = 0; y < height; y++) {
    const filterType = decompressed[y * stride];
    const prevLineStart = (y - 1) * stride + 1;
    const currLineStart = y * stride + 1;

    for (let x = 0; x < width * bytesPerPixel; x++) {
      const bytePos = currLineStart + x;
      const rawByte = decompressed[bytePos];
      const a = (x >= bytesPerPixel) ? reconstructed[bytePos - bytesPerPixel] : 0;
      const b = (y > 0) ? reconstructed[prevLineStart + x] : 0;
      const c = (x >= bytesPerPixel && y > 0) ? reconstructed[prevLineStart + x - bytesPerPixel] : 0;

      let val = rawByte;
      if (filterType === 1) val = (rawByte + a) & 0xff;
      else if (filterType === 2) val = (rawByte + b) & 0xff;
      else if (filterType === 3) val = (rawByte + Math.floor((a + b) / 2)) & 0xff;
      else if (filterType === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        let pr;
        if (pa <= pb && pa <= pc) pr = a;
        else if (pb <= pc) pr = b;
        else pr = c;
        val = (rawByte + pr) & 0xff;
      }
      reconstructed[bytePos] = val;
    }
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * stride + 1 + x * 4;
      const r = reconstructed[idx];
      const g = reconstructed[idx + 1];
      const b = reconstructed[idx + 2];
      let a = reconstructed[idx + 3];

      // Remove soft background tint if it's pastel lavender-blue
      // background colors around bottom-right are ~200-240
      const isPastelSky = (r > 190 && r < 245 && g > 200 && g < 245 && b > 230);
      const isFlowerWhite = (r > 245 && g > 245 && b > 245);
      const isFlowerPink = (r > 235 && g < 205);
      const isLeafBlue = (r < 170 && b > 210);

      if (isPastelSky && !isFlowerWhite && !isFlowerPink && !isLeafBlue) {
        a = 0;
      }
      reconstructed[idx + 3] = a;
    }
  }

  const newDecompressed = Buffer.alloc(decompressed.length);
  for (let y = 0; y < height; y++) {
    newDecompressed[y * stride] = 0;
    reconstructed.copy(newDecompressed, y * stride + 1, y * stride + 1, y * stride + 1 + width * 4);
  }

  const newIdat = zlib.deflateSync(newDecompressed);
  const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdrChunk = Buffer.alloc(25);
  ihdrChunk.writeUInt32BE(13, 0);
  ihdrChunk.write('IHDR', 4);
  ihdrChunk.writeUInt32BE(width, 8);
  ihdrChunk.writeUInt32BE(height, 12);
  ihdrChunk[16] = 8;
  ihdrChunk[17] = 6;
  ihdrChunk[18] = 0;
  ihdrChunk[19] = 0;
  ihdrChunk[20] = 0;
  ihdrChunk.writeUInt32BE(zlib.crc32(ihdrChunk.subarray(4, 21)), 21);

  const idatChunk = Buffer.alloc(12 + newIdat.length);
  idatChunk.writeUInt32BE(newIdat.length, 0);
  idatChunk.write('IDAT', 4);
  newIdat.copy(idatChunk, 8);
  idatChunk.writeUInt32BE(zlib.crc32(idatChunk.subarray(4, 8 + newIdat.length)), 8 + newIdat.length);

  const iendChunk = Buffer.from([0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

  fs.writeFileSync(outputPath, Buffer.concat([pngHeader, ihdrChunk, idatChunk, iendChunk]));
  console.log('Saved transparent flower to', outputPath);
}

cleanBrFlower('images/services-flower-br.png', 'images/services-flower-br-clean.png');
