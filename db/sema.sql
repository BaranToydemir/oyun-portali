CREATE TABLE IF NOT EXISTS kullanicilar (
  id SERIAL PRIMARY KEY,
  ad VARCHAR(30) NOT NULL,
  eposta VARCHAR(255) NOT NULL UNIQUE,
  parola_hash TEXT NOT NULL,
  rol VARCHAR(10) NOT NULL DEFAULT 'oyuncu' CHECK (rol IN ('oyuncu', 'yonetici')),
  olusturma TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gorevler (
  id SERIAL PRIMARY KEY,
  baslik VARCHAR(60) NOT NULL,
  aciklama VARCHAR(500) NOT NULL DEFAULT '',
  xp INTEGER NOT NULL CHECK (xp BETWEEN 5 AND 500),
  zorluk VARCHAR(5) NOT NULL CHECK (zorluk IN ('kolay', 'orta', 'zor')),
  aktif BOOLEAN NOT NULL DEFAULT true
);

-- Bir oyuncu bir görevi yalnızca bir kez tamamlayabilir: birincil anahtar bunu garanti eder
CREATE TABLE IF NOT EXISTS tamamlamalar (
  kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  gorev_id INTEGER NOT NULL REFERENCES gorevler(id) ON DELETE CASCADE,
  xp INTEGER NOT NULL,
  tarih TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (kullanici_id, gorev_id)
);

CREATE INDEX IF NOT EXISTS idx_tamamlamalar_gorev_id ON tamamlamalar (gorev_id);
CREATE INDEX IF NOT EXISTS idx_tamamlamalar_kullanici_tarih ON tamamlamalar (kullanici_id, tarih);

INSERT INTO gorevler (baslik, aciklama, xp, zorluk) VALUES
  ('İlk giriş', 'Platforma ilk kez giriş yap.', 10, 'kolay'),
  ('Quiz ustası', 'Bir quizi hatasız bitir.', 50, 'zor');
