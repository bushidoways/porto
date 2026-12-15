// Memastikan tiap tautan dan aset relatif di semua halaman HTML menunjuk ke file yang ada.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === 'node_modules' || e.name.startsWith('.')) return [];
    const full = path.join(dir, e.name);
    return e.isDirectory() ? htmlFiles(full) : e.name.endsWith('.html') ? [full] : [];
  });
}

test('semua href dan src relatif menunjuk ke file yang ada', () => {
  const pages = htmlFiles(root);
  assert.ok(pages.length >= 7, 'beranda dan enam artikel harus ada');
  const broken = [];
  for (const page of pages) {
    const html = fs.readFileSync(page, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = m[1];
      if (/^(https?:|data:|mailto:|#)/.test(url)) continue;
      const clean = url.split('#')[0].split('?')[0];
      let target = path.resolve(path.dirname(page), clean);
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) broken.push(`${path.relative(root, page)} -> ${url}`);
    }
  }
  assert.deepEqual(broken, []);
});

test('tiap halaman punya title, deskripsi, dan satu h1', () => {
  for (const page of htmlFiles(root)) {
    const html = fs.readFileSync(page, 'utf8');
    const name = path.relative(root, page);
    assert.match(html, /<title>[^<]+<\/title>/, `${name}: title`);
    assert.match(html, /<meta name="description" content="[^"]+"/, `${name}: description`);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${name}: harus tepat satu h1`);
  }
});
