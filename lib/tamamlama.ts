import "server-only";
import { sorgu } from "./db";

export type TamamlamaSonucu =
  | { durum: "tamam"; xp: number }
  | { durum: "yok" }
  | { durum: "zaten" }
  | { durum: "sinir" };

const GUNLUK_GOREV_SINIRI = 5;

// XP istekten DEĞİL, veritabanındaki görevden okunur.
// Aynı görevi iki kez tamamlamayı birincil anahtar engeller (ON CONFLICT DO NOTHING).
// Son 24 saatte en fazla 5 görev tamamlanabilir (Ödev 3).
export async function gorevTamamla(
  kullaniciId: number,
  gorevId: number
): Promise<TamamlamaSonucu> {
  // Önce bu görev zaten tamamlanmış mı kontrolü gerekmeden son 24 saat sınırına bakalım
  const [son24] = await sorgu<{ adet: number }>(
    `SELECT count(*)::int AS adet
     FROM tamamlamalar
     WHERE kullanici_id = $1 AND tarih >= now() - INTERVAL '24 hours'`,
    [kullaniciId]
  );
  if ((son24?.adet ?? 0) >= GUNLUK_GOREV_SINIRI) {
    // Zaten tamamlanmış görevse "zaten", değilse "sinir" döndür
    const [onceki] = await sorgu(
      `SELECT 1 FROM tamamlamalar WHERE kullanici_id = $1 AND gorev_id = $2`,
      [kullaniciId, gorevId]
    );
    return onceki ? { durum: "zaten" } : { durum: "sinir" };
  }

  const eklenen = await sorgu<{ xp: number }>(
    `INSERT INTO tamamlamalar (kullanici_id, gorev_id, xp)
     SELECT $1, id, xp FROM gorevler WHERE id = $2 AND aktif
     ON CONFLICT (kullanici_id, gorev_id) DO NOTHING
     RETURNING xp`,
    [kullaniciId, gorevId]
  );
  if (eklenen.length > 0) return { durum: "tamam", xp: eklenen[0].xp };

  // Hiç satır eklenmediyse: ya görev yok/pasif ya da zaten tamamlanmış
  const [onceki] = await sorgu(
    `SELECT 1 FROM tamamlamalar WHERE kullanici_id = $1 AND gorev_id = $2`,
    [kullaniciId, gorevId]
  );
  return onceki ? { durum: "zaten" } : { durum: "yok" };
}

export async function tamamlananGorevIdleri(kullaniciId: number) {
  const satirlar = await sorgu<{ gorev_id: number }>(
    `SELECT gorev_id FROM tamamlamalar WHERE kullanici_id = $1`,
    [kullaniciId]
  );
  return new Set(satirlar.map((s) => s.gorev_id));
}

export async function kullaniciTamamlananlariGetir(kullaniciId: number) {
  return sorgu<{ gorevId: number; baslik: string; xp: number }>(
    `SELECT t.gorev_id AS "gorevId", g.baslik, t.xp
     FROM tamamlamalar t
     JOIN gorevler g ON g.id = t.gorev_id
     WHERE t.kullanici_id = $1
     ORDER BY t.tarih DESC`,
    [kullaniciId]
  );
}

export async function istatistikler() {
  const [s] = await sorgu<{
    oyuncu: number;
    gorev: number;
    tamamlama: number;
    dagitilanXp: number;
  }>(
    `SELECT (SELECT count(*) FROM kullanicilar)::int AS oyuncu,
            (SELECT count(*) FROM gorevler)::int AS gorev,
            (SELECT count(*) FROM tamamlamalar)::int AS tamamlama,
            (SELECT COALESCE(SUM(xp), 0) FROM tamamlamalar)::int AS "dagitilanXp"`
  );
  return s;
}

// Ödev 1: Liderlik tablosu — tek SELECT (JOIN, GROUP BY, ORDER BY, LIMIT 10)
export async function liderlikTablosu() {
  return sorgu<{
    id: number;
    ad: string;
    tamamlananSayisi: number;
    toplamXp: number;
  }>(
    `SELECT k.id,
            k.ad,
            COUNT(t.gorev_id)::int AS "tamamlananSayisi",
            COALESCE(SUM(t.xp), 0)::int AS "toplamXp"
     FROM kullanicilar k
     LEFT JOIN tamamlamalar t ON t.kullanici_id = k.id
     GROUP BY k.id, k.ad
     ORDER BY "toplamXp" DESC, k.id ASC
     LIMIT 10`
  );
}
