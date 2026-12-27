import * as z from "zod";
import { GirisSemasi } from "@/lib/semalar";
import { kimlikDogrula, mevcutKullanici } from "@/lib/dal";
import { oturumOlustur, oturumSil } from "@/lib/oturum";
import { govdeOku, hata } from "@/lib/api";
import { basarisizDeneme, denemeleriSifirla, engelliMi } from "@/lib/sinir";

// GET /api/oturum → giriş yapmış kullanıcı
export async function GET() {
  const kullanici = await mevcutKullanici();
  if (!kullanici) return hata(401, "Giriş yapılmamış");
  return Response.json(kullanici);
}

// POST /api/oturum → giriş yap, oturum çerezini ayarla
export async function POST(request: Request) {
  const govde = await govdeOku(request);
  if (govde === undefined)
    return hata(400, "İstek gövdesi geçerli JSON olmalı");

  const sonuc = GirisSemasi.safeParse(govde);
  if (!sonuc.success)
    return hata(400, "Geçersiz girdi", z.flattenError(sonuc.error).fieldErrors);

  const { eposta, parola } = sonuc.data;
  if (engelliMi(eposta)) return hata(429, "Çok fazla hatalı deneme");

  const kullanici = await kimlikDogrula(eposta, parola);
  if (!kullanici) {
    basarisizDeneme(eposta);
    return hata(401, "E-posta veya parola hatalı");
  }

  denemeleriSifirla(eposta);
  await oturumOlustur({ kullaniciId: kullanici.id, rol: kullanici.rol });
  return Response.json({
    id: kullanici.id,
    ad: kullanici.ad,
    rol: kullanici.rol,
  });
}

// DELETE /api/oturum → çıkış yap
export async function DELETE() {
  await oturumSil();
  return new Response(null, { status: 204 });
}
