import "server-only";
import { sorgu } from "./db";
import { env } from "./env";

export type Rol = "oyuncu" | "yonetici";

export interface Kullanici {
  id: number;
  ad: string;
  eposta: string;
  parolaHash: string;
  rol: Rol;
}

// Sütun adları snake_case, TypeScript alanları camelCase: AS ile eşliyoruz
const ALANLAR = `id, ad, eposta, parola_hash AS "parolaHash", rol`;

export async function kullaniciBulEposta(eposta: string) {
  const [k] = await sorgu<Kullanici>(
    `SELECT ${ALANLAR} FROM kullanicilar WHERE eposta = $1`,
    [eposta]
  );
  return k;
}

export async function kullaniciGetir(id: number) {
  const [k] = await sorgu<Kullanici>(
    `SELECT ${ALANLAR} FROM kullanicilar WHERE id = $1`,
    [id]
  );
  return k;
}

export async function kullaniciOlustur(veri: {
  ad: string;
  eposta: string;
  parolaHash: string;
}) {
  const rol: Rol =
    veri.eposta === env.YONETICI_EPOSTA ? "yonetici" : "oyuncu";
  const [yeni] = await sorgu<Kullanici>(
    `INSERT INTO kullanicilar (ad, eposta, parola_hash, rol)
     VALUES ($1, $2, $3, $4) RETURNING ${ALANLAR}`,
    [veri.ad, veri.eposta, veri.parolaHash, rol]
  );
  return yeni;
}

// Yönetim paneli için: parola hash'i SEÇİLMEZ
export async function kullanicilariListele() {
  return sorgu<{
    id: number;
    ad: string;
    eposta: string;
    rol: Rol;
    toplamXp: number;
  }>(
    `SELECT k.id, k.ad, k.eposta, k.rol, COALESCE(SUM(t.xp), 0)::int AS "toplamXp"
     FROM kullanicilar k LEFT JOIN tamamlamalar t ON t.kullanici_id = k.id
     GROUP BY k.id ORDER BY k.id`
  );
}

export async function rolDegistir(id: number, rol: Rol) {
  const satirlar = await sorgu(
    `UPDATE kullanicilar SET rol = $2 WHERE id = $1 RETURNING id`,
    [id, rol]
  );
  return satirlar.length > 0;
}

// API ucu (PATCH /api/kullanicilar/[id]) için güncellenen DTO döner
export async function kullaniciRolGuncelle(id: number, rol: Rol) {
  const [guncel] = await sorgu<{ id: number; ad: string; rol: Rol }>(
    `UPDATE kullanicilar SET rol = $2 WHERE id = $1 RETURNING id, ad, rol`,
    [id, rol]
  );
  return guncel;
}
