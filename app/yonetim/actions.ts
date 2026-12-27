"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { yoneticiGerekli } from "@/lib/dal";
import { gorevGetir, gorevGuncelle, gorevSil } from "@/lib/gorevler";
import { rolDegistir } from "@/lib/kullanicilar";
import { GorevOlusturSemasi } from "@/lib/semalar";
import { gorevFormunuOku } from "@/lib/formlar";
import type { FormDurumu } from "../gorevler/actions";

// Her eylem İLK İŞ olarak yetkiyi kontrol eder: düzen (layout) kontrolü eylemleri kapsamaz
export async function gorevDuzenle(
  id: number,
  _onceki: FormDurumu,
  formData: FormData
): Promise<FormDurumu> {
  await yoneticiGerekli();

  const ham = gorevFormunuOku(formData);
  const sonuc = GorevOlusturSemasi.safeParse({
    ...ham,
    aktif: ham.aktif === "on",
  });
  if (!sonuc.success) {
    return {
      hatalar: z.flattenError(sonuc.error).fieldErrors,
      degerler: ham,
    };
  }

  const gorev = await gorevGuncelle(id, sonuc.data);
  if (!gorev)
    return { mesaj: "Görev bulunamadı (silinmiş olabilir).", degerler: ham };

  revalidatePath("/yonetim");
  revalidatePath("/gorevler");
  redirect("/yonetim");
}

export async function gorevDurumDegistir(id: number) {
  await yoneticiGerekli();
  const gorev = await gorevGetir(id);
  if (gorev) await gorevGuncelle(id, { aktif: !gorev.aktif });
  revalidatePath("/yonetim");
  revalidatePath("/gorevler");
}

export async function gorevKaldir(id: number) {
  await yoneticiGerekli();
  await gorevSil(id);
  revalidatePath("/yonetim");
  revalidatePath("/gorevler");
  revalidatePath("/liderlik");
}

const RolSemasi = z.enum(["oyuncu", "yonetici"]);

export async function rolGuncelle(id: number, formData: FormData) {
  const ben = await yoneticiGerekli();
  if (id === ben.id) return; // yönetici kendi rolünü düşüremez (panelde kimse kalmayabilir)

  const rol = RolSemasi.safeParse(formData.get("rol"));
  if (!rol.success) return; // listede olmayan bir değer elle gönderilmiş

  await rolDegistir(id, rol.data);
  revalidatePath("/yonetim/kullanicilar");
}
