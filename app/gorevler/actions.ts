"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { gorevOlustur } from "@/lib/gorevler";
import { GorevOlusturSemasi } from "@/lib/semalar";
import { mevcutKullanici } from "@/lib/dal";
import { gorevFormunuOku } from "@/lib/formlar";
import { gorevTamamla } from "@/lib/tamamlama";

export type FormDurumu = {
  hatalar?: Partial<Record<string, string[]>>;
  degerler?: Record<string, string>;
  mesaj?: string;
};

export async function gorevEkle(
  _onceki: FormDurumu,
  formData: FormData
): Promise<FormDurumu> {
  // Form yalnızca yöneticiye gösterilse de kontrol burada yapılır
  const kullanici = await mevcutKullanici();
  if (kullanici?.rol !== "yonetici")
    return { mesaj: "Bu işlem için yönetici olmalısınız." };

  const ham = gorevFormunuOku(formData);
  const sonuc = GorevOlusturSemasi.safeParse({
    ...ham,
    aktif: ham.aktif === "on",
  });
  if (!sonuc.success) {
    // Hataları ve girilen değerleri forma geri gönder
    return {
      hatalar: z.flattenError(sonuc.error).fieldErrors,
      degerler: ham,
    };
  }

  await gorevOlustur(sonuc.data);
  revalidatePath("/gorevler");
  revalidatePath("/yonetim");
  redirect("/gorevler");
}

export type TamamlaDurumu = { mesaj?: string };

// Kim olduğu oturumdan, kaç XP kazanacağı veritabanından gelir
export async function tamamla(
  gorevId: number,
  _onceki: TamamlaDurumu,
  _formData: FormData
): Promise<TamamlaDurumu> {
  const kullanici = await mevcutKullanici();
  if (!kullanici) return { mesaj: "Önce giriş yapın." };

  const sonuc = await gorevTamamla(kullanici.id, gorevId);
  if (sonuc.durum === "yok")
    return { mesaj: "Görev bulunamadı ya da aktif değil." };
  if (sonuc.durum === "zaten") return { mesaj: "Bu görevi zaten tamamladın." };
  if (sonuc.durum === "sinir")
    return { mesaj: "Son 24 saatte en fazla 5 görev tamamlayabilirsin." };

  revalidatePath("/gorevler");
  revalidatePath("/profil");
  revalidatePath("/liderlik");
  return { mesaj: `+${sonuc.xp} XP kazandın!` };
}
