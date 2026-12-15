/*
 * Logika sandi murni (tanpa DOM) supaya bisa diuji di Node dan dipakai di browser.
 * Di browser diekspos sebagai window.Sandi; di Node lewat require().
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Sandi = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const isLetter = (ch) => /^[a-z]$/i.test(ch);

  // Error yang pesannya boleh langsung ditampilkan ke pengguna.
  class InputError extends Error {}

  function toInt(value, name) {
    const s = String(value ?? '').trim();
    if (!/^-?\d+$/.test(s)) throw new InputError(`${name} harus berupa bilangan bulat.`);
    return parseInt(s, 10);
  }

  const mod26 = (n) => ((n % 26) + 26) % 26;

  function shiftLetter(ch, by) {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(mod26(ch.charCodeAt(0) - base + by) + base);
  }

  function caesar(text, shiftRaw, decrypt = false) {
    const shift = toInt(shiftRaw, 'Jumlah geseran');
    return text.replace(/[a-z]/gi, (ch) => shiftLetter(ch, decrypt ? -shift : shift));
  }

  function atbash(text) {
    return text.replace(/[a-z]/gi, (ch) => {
      const base = ch <= 'Z' ? 65 : 97;
      return String.fromCharCode(base + 25 - (ch.charCodeAt(0) - base));
    });
  }

  function cleanKey(key) {
    return String(key ?? '').replace(/[^a-z]/gi, '').toUpperCase();
  }

  function requireKey(keyRaw) {
    const key = cleanKey(keyRaw);
    if (!key) throw new InputError('Kata kunci harus berisi minimal satu huruf A sampai Z.');
    return key;
  }

  function vigenere(text, keyRaw, decrypt = false) {
    const key = requireKey(keyRaw);
    let i = 0;
    let out = '';
    for (const ch of text) {
      if (isLetter(ch)) {
        const k = key.charCodeAt(i % key.length) - 65;
        out += shiftLetter(ch, decrypt ? -k : k);
        i++;
      } else out += ch;
    }
    return out;
  }

  // Alfabet cipher: huruf kunci (tanpa duplikat) di depan, sisanya urut.
  function substitutionAlphabet(keyRaw) {
    const seen = new Set();
    let out = '';
    for (const c of requireKey(keyRaw) + AZ) {
      if (!seen.has(c)) {
        seen.add(c);
        out += c;
      }
    }
    return out;
  }

  function substitution(text, keyRaw, decrypt = false) {
    const cipher = substitutionAlphabet(keyRaw);
    const from = decrypt ? cipher : AZ;
    const to = decrypt ? AZ : cipher;
    return text.replace(/[a-z]/gi, (ch) => {
      const mapped = to[from.indexOf(ch.toUpperCase())];
      return ch <= 'Z' ? mapped : mapped.toLowerCase();
    });
  }

  const RAIL_MIN = 2;
  const RAIL_MAX = 10;

  function parseRails(railsRaw) {
    const n = toInt(railsRaw, 'Jumlah rel');
    if (n < RAIL_MIN || n > RAIL_MAX) {
      throw new InputError(`Jumlah rel harus antara ${RAIL_MIN} dan ${RAIL_MAX}.`);
    }
    return n;
  }

  // Nomor rel untuk tiap posisi karakter pada pola zig-zag.
  function railPattern(length, rails) {
    const pattern = [];
    let rail = 0;
    let dir = 1;
    for (let i = 0; i < length; i++) {
      pattern.push(rail);
      if (rail === 0) dir = 1;
      else if (rail === rails - 1) dir = -1;
      rail += dir;
    }
    return pattern;
  }

  function railEncrypt(text, railsRaw) {
    const rails = parseRails(railsRaw);
    const chars = Array.from(text);
    const rows = Array.from({ length: rails }, () => []);
    railPattern(chars.length, rails).forEach((r, i) => rows[r].push(chars[i]));
    return rows.map((r) => r.join('')).join('');
  }

  function railDecrypt(text, railsRaw) {
    const rails = parseRails(railsRaw);
    const chars = Array.from(text);
    const pattern = railPattern(chars.length, rails);
    const counts = Array(rails).fill(0);
    pattern.forEach((r) => counts[r]++);
    const rows = [];
    let start = 0;
    for (let r = 0; r < rails; r++) {
      rows.push(chars.slice(start, start + counts[r]));
      start += counts[r];
    }
    const next = Array(rails).fill(0);
    return pattern.map((r) => rows[r][next[r]++]).join('');
  }

  function base64Encode(text) {
    let bin = '';
    new TextEncoder().encode(text).forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  function base64Decode(text) {
    const compact = text.replace(/\s+/g, '');
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(compact) || compact.length % 4 === 1) {
      throw new InputError('Teks ini bukan Base64 yang valid. Base64 hanya berisi A-Z, a-z, 0-9, +, / dan = di akhir.');
    }
    const padded = compact + '='.repeat((4 - (compact.length % 4)) % 4);
    let bin;
    try {
      bin = atob(padded);
    } catch {
      throw new InputError('Teks ini bukan Base64 yang valid.');
    }
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    } catch {
      throw new InputError('Base64 valid, tapi isinya bukan teks UTF-8 (mungkin data biner).');
    }
  }

  async function sha256(text) {
    const subtle = globalThis.crypto && globalThis.crypto.subtle;
    if (!subtle) throw new InputError('Browser ini tidak menyediakan Web Crypto. Buka halaman lewat https:// atau localhost.');
    const buf = await subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  }

  // Jumlah bit yang berbeda antara dua hash hex dengan panjang sama.
  function bitDifference(hexA, hexB) {
    let diff = 0;
    for (let i = 0; i < hexA.length; i++) {
      let x = parseInt(hexA[i], 16) ^ parseInt(hexB[i], 16);
      while (x) {
        diff += x & 1;
        x >>= 1;
      }
    }
    return diff;
  }

  return {
    AZ, RAIL_MIN, RAIL_MAX, InputError, isLetter, mod26, toInt, cleanKey,
    caesar, atbash, vigenere, substitutionAlphabet, substitution,
    railPattern, railEncrypt, railDecrypt, parseRails,
    base64Encode, base64Decode, sha256, bitDifference,
  };
});
