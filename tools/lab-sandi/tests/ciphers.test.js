const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../assets/js/ciphers.js');

test('Caesar: HELLO digeser 3 menjadi KHOOR, dan bisa dibalik', () => {
  assert.equal(S.caesar('HELLO', 3), 'KHOOR');
  assert.equal(S.caesar('KHOOR', 3, true), 'HELLO');
  assert.equal(S.caesar('Xyz, abc!', 3), 'Abc, def!');
  assert.equal(S.caesar('abc', -1), 'zab');
  assert.equal(S.caesar('abc', 29), 'def');
});

test('Caesar: geseran kosong atau bukan bilangan bulat ditolak', () => {
  assert.throws(() => S.caesar('abc', ''), S.InputError);
  assert.throws(() => S.caesar('abc', '1.5'), S.InputError);
});

test('Atbash: simetris', () => {
  assert.equal(S.atbash('WIZARD'), 'DRAZIW');
  assert.equal(S.atbash(S.atbash('Halo Dunia')), 'Halo Dunia');
});

test('Vigenere: vektor uji klasik ATTACKATDAWN + LEMON', () => {
  assert.equal(S.vigenere('ATTACKATDAWN', 'LEMON'), 'LXFOPVEFRNHR');
  assert.equal(S.vigenere('LXFOPVEFRNHR', 'LEMON', true), 'ATTACKATDAWN');
});

test('Vigenere: spasi tidak menghabiskan huruf kunci; kunci kosong ditolak', () => {
  assert.equal(S.vigenere('AT TACK', 'LEMON'), 'LX FOPV');
  assert.throws(() => S.vigenere('abc', '123'), S.InputError);
});

test('Substitusi: alfabet dari kata kunci dan bolak-balik', () => {
  assert.equal(S.substitutionAlphabet('RAHASIA'), 'RAHSIBCDEFGJKLMNOPQTUVWXYZ');
  const enc = S.substitution('Serangan Fajar', 'RAHASIA');
  assert.notEqual(enc, 'Serangan Fajar');
  assert.equal(S.substitution(enc, 'RAHASIA', true), 'Serangan Fajar');
});

test('Rail Fence: vektor uji WEAREDISCOVEREDFLEEATONCE, 3 rel', () => {
  const plain = 'WEAREDISCOVEREDFLEEATONCE';
  const cipher = 'WECRLTEERDSOEEFEAOCAIVDEN';
  assert.equal(S.railEncrypt(plain, 3), cipher);
  assert.equal(S.railDecrypt(cipher, 3), plain);
});

test('Rail Fence: aman untuk emoji dan semua jumlah rel 2-10', () => {
  const text = 'Halo 😀 dunia, ini uji coba rail fence';
  for (let r = 2; r <= 10; r++) {
    assert.equal(S.railDecrypt(S.railEncrypt(text, r), r), text);
  }
  assert.throws(() => S.railEncrypt('abc', 1), S.InputError);
  assert.throws(() => S.railEncrypt('abc', 11), S.InputError);
});

test('Base64: Man -> TWFu, UTF-8, dan input tidak valid', () => {
  assert.equal(S.base64Encode('Man'), 'TWFu');
  assert.equal(S.base64Decode('TWFu'), 'Man');
  assert.equal(S.base64Decode(S.base64Encode('Sandi é 日本')), 'Sandi é 日本');
  assert.equal(S.base64Decode('TWE'), 'Ma');
  assert.throws(() => S.base64Decode('bukan base64!'), S.InputError);
});

test('SHA-256: vektor uji standar', async () => {
  assert.equal(
    await S.sha256('abc'),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
  );
  assert.equal(
    await S.sha256(''),
    'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  );
});

test('bitDifference: menghitung bit yang berbeda', () => {
  assert.equal(S.bitDifference('00', '00'), 0);
  assert.equal(S.bitDifference('0f', 'f0'), 8);
  assert.equal(S.bitDifference('ff', '00'), 8);
});
