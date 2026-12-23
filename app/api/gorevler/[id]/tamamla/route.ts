import { revalidatePath } from "next/cache";
import { gorevGetir } from "@/lib/gorevler";
import { gorevTamamlamaKaydet } from "@/lib/kullanicilar";
import { hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// POST /api/gorevler/[id]/tamamla — yalnızca giriş yapmış kullanıcıya açık (rol şartı yok)
export async function POST(_request: Request, { params }: Baglam) {
  const yetki = await yetkiKontrol();
  if ("yanit" in yetki) return yetki.yanit;

  const id = idOku((await params).id);
  if (id === null) return hata(400, "Geçersiz id");

  const gorev = await gorevGetir(id);
  if (!gorev) return hata(404, "Görev bulunamadı");
  if (!gorev.aktif) return hata(409, "Pasif görev tamamlanamaz");

  const kaydedildi = await gorevTamamlamaKaydet(yetki.kullanici.id, {
    gorevId: gorev.id,
    baslik: gorev.baslik,
    xp: gorev.xp,
  });
  if (!kaydedildi) return hata(409, "Bu görevi zaten tamamladınız");

  revalidatePath("/profil");
  return Response.json({
    oyuncu: yetki.kullanici.ad,
    kazanilanXp: gorev.xp,
  });
}
