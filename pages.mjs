// Build GitHub Pages from the public single-file edition. Requires Node 20+.
// node pages.mjs path/to/EVEREST-IV-4K.html [output-directory]
// No re-encoding. The SHA-256 digest of the entire release and all 61
// media filenames are checked before deployment. Only public files go in _site.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createInterface} from 'node:readline';
import {fileURLToPath} from 'node:url';

const home = path.dirname(fileURLToPath(import.meta.url));
const asset = process.argv[2] || 'EVEREST-IV-4K.html';
const out = process.argv[3] || '_site';
const digest = '75ebf3d0ad53d02e2ca5c693fd0836e811c0a1dff4d857e6125f858b3614eada';
const hash = createHash('sha256');
for await (const block of fs.createReadStream(asset,{highWaterMark:2**20})) hash.update(block);
assert.equal(hash.digest('hex'), digest, 'Unexpected release file');
const html = fs.readFileSync(path.join(home,'player.html'),'utf8');
const manifest = JSON.parse(html.match(/<script>const movie=(.+);\r?\n/)[1]);
assert.equal(manifest.chunks.length,61);
assert.equal(manifest.duration,174);
if (!fs.existsSync(out)) fs.mkdirSync(out,{recursive:true});
assert.equal(fs.readdirSync(out).length,0,'Choose an empty output directory');
const save = (file,b) => fs.writeFileSync(path.join(out,file), b, {flag:'wx'});

// Each encoded block in the HTML is at most 1.5 MiB before base64.
// Reassemble those bytes in the order specified by the player.
const src = fs.createReadStream(asset,{highWaterMark:2**20});
const lines = createInterface({input:src,crlfDelay:Infinity});
const marker = '<script type="application/octet-stream">';
const tail = '</script><script>addFilmSegment(';
let first = true, index = 0, bytes = 0, parts = [];
try {
  for await (const line of lines) {
    if (!line.startsWith(marker)) continue;
    const end = line.indexOf(tail,marker.length);
    assert(end > marker.length);
    const buf = Buffer.from(line.slice(marker.length,end), 'base64');
    if (first) {
      assert(buf.equals(Buffer.from(manifest.init,'base64')), 'Initialization segment differs');
      first = false;
      continue;
    }
    const item = manifest.chunks[index];
    parts.push(buf);
    bytes += buf.length;
    if (bytes < item.size) continue;
    assert.equal(bytes,item.size);
    const data = Buffer.concat(parts);
    const tag = createHash('sha256').update(data).digest('hex').slice(0,12);
    const name = 'ascent-' + String(index).padStart(2,'0') + '-' + tag + '.m4s';
    assert.equal(item.file,name);
    save(name,data);
    parts = [];
    bytes = 0;
    if (++index === manifest.chunks.length) break;
  }
} finally {
  lines.close();
  src.destroy();
}
assert.equal(index,manifest.chunks.length);
save('index.html',html);
for (const name of ['cover.webp','README.md','CREDITS.md','axe.webp','dawn.webp','ridge.webp']) {
  save(name,fs.readFileSync(path.join(home,name)));
}
console.log('Verified 4K film, wrote',index,'media segments to',out);
