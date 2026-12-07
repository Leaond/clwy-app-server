const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([length, typeBuf, data, crc]);
}

function baseColor(name) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return [70 + (hash % 110), 70 + ((hash >> 8) % 110), 70 + ((hash >> 16) % 110)];
}

function placeholderImage(name, width = 640, height = 360) {
  const [r, g, b] = baseColor(name);
  const stride = width * 3 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const rowStart = y * stride;
    raw[rowStart] = 0;
    for (let x = 0; x < width; x += 1) {
      const shade = 0.5 + 0.5 * ((x + y) / (width + height));
      const i = rowStart + 1 + x * 3;
      raw[i] = Math.round(r * shade);
      raw[i + 1] = Math.round(g * shade);
      raw[i + 2] = Math.round(b * shade);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function ensurePlaceholderImages(publicDir) {
  const imageDir = path.join(publicDir, 'uploads', 'images');
  fs.mkdirSync(imageDir, { recursive: true });
  fs.mkdirSync(path.join(publicDir, 'uploads', 'videos'), { recursive: true });

  const names = new Set(['avatar-admin.png', 'avatar-default.png', 'app.png', 'app-store.png']);
  const dataDir = path.join(__dirname, '..', 'data');
  for (const file of fs.readdirSync(dataDir)) {
    const text = fs.readFileSync(path.join(dataDir, file), 'utf8');
    for (const match of text.matchAll(/\/uploads\/images\/([\w.-]+)/g)) names.add(match[1]);
  }
  for (const name of names) {
    const target = path.join(imageDir, name);
    if (!fs.existsSync(target)) fs.writeFileSync(target, placeholderImage(name));
  }
}

module.exports = { placeholderImage, ensurePlaceholderImages };
