import { revalidatePath } from "next/cache";
import { gorevTamamla } from "@/lib/tamamlama";
import { hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// POST /api/gorevler/[id]/tamamla — yalnızca giriş yapmış kullanıcıya açık (rol şartı yok)
export async function POST(_request: Request, { params }: Baglam) {
  const yetki = await yetkiKontrol();
  if ("yanit" in yetki) return yetki.yanit;

  const id = idOku((await params).id);
  if (id === null) return hata(400, "Geçersiz id");

  const sonuc = await gorevTamamla(yetki.kullanici.id, id);
  if (sonuc.durum === "yok")
    return hata(404, "Görev bulunamadı veya aktif değil");
  if (sonuc.durum === "zaten") return hata(409, "Bu görevi zaten tamamladınız");
  if (sonuc.durum === "sinir")
    return hata(429, "Son 24 saatte en fazla 5 görev tamamlayabilirsiniz");

  revalidatePath("/gorevler");
  revalidatePath("/profil");
  revalidatePath("/liderlik");
  return Response.json({
    oyuncu: yetki.kullanici.ad,
    kazanilanXp: sonuc.xp,
  });
}
