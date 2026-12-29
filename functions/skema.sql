-- tabel D1 buat tepuk tangan dan komentar. aman dijalankan berulang.
-- pembaca = nomor acak dari browser, bukan IP atau email
CREATE TABLE IF NOT EXISTS tepuk (
  tulisan TEXT NOT NULL, pembaca TEXT NOT NULL, jumlah INTEGER NOT NULL,
  PRIMARY KEY (tulisan, pembaca)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS komentar (
  id INTEGER PRIMARY KEY, tulisan TEXT NOT NULL, pembaca TEXT NOT NULL,
  nama TEXT NOT NULL, isi TEXT NOT NULL, waktu INTEGER NOT NULL,
  tampil INTEGER NOT NULL DEFAULT 0, balas TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS komentar_tulisan ON komentar (tulisan, waktu);
CREATE INDEX IF NOT EXISTS komentar_antre ON komentar (pembaca) WHERE tampil = 0;
