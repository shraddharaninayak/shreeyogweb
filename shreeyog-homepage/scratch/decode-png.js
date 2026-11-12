const fs = require('fs');
const zlib = require('zlib');

function decodePNG(filePath) {
  const buf = fs.readFileSync(filePath);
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

  const compressed = Buffer.concat(idatChunks);
  const decompressed = zlib.inflateSync(compressed);

  console.log(filePath, { width, height, bitDepth, colorType, decompressedLen: decompressed.length });

  // For RGBA (colorType === 6, bitDepth === 8):
  // each scanline has 1 filter byte + width * 4 bytes
  if (colorType === 6 && bitDepth === 8) {
    const bytesPerPixel = 4;
    const stride = 1 + width * bytesPerPixel;
    // Check top-left pixel (x=0, y=0)
    const r0 = decompressed[1];
    const g0 = decompressed[2];
    const b0 = decompressed[3];
    const a0 = decompressed[4];
    console.log('  Top-left (0,0) RGBA:', r0, g0, b0, a0);

    // Check bottom-right pixel (x=width-1, y=height-1)
    const lastLinePos = (height - 1) * stride;
    const lastPixPos = lastLinePos + 1 + (width - 1) * bytesPerPixel;
    console.log('  Bottom-right RGBA:', decompressed[lastPixPos], decompressed[lastPixPos+1], decompressed[lastPixPos+2], decompressed[lastPixPos+3]);
  }
}

decodePNG('images/about-branch-tr.png');
decodePNG('images/services-flower-tl.png');
decodePNG('images/services-flower-br.png');
decodePNG('images/projects-flower-tl.png');
decodePNG('images/projects-flower-br.png');
