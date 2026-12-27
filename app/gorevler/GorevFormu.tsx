"use client";

import { useActionState } from "react";
import type { FormDurumu } from "./actions";

type Props = {
  eylem: (onceki: FormDurumu, formData: FormData) => Promise<FormDurumu>;
  baslangic?: Record<string, string>; // düzenlemede görevin mevcut değerleri
  dugme: string;
};

export default function GorevFormu({ eylem, baslangic, dugme }: Props) {
  const [durum, formAction, bekliyor] = useActionState(eylem, {
    degerler: baslangic,
  });
  const h = durum.hatalar;
  const d = durum.degerler;

  return (
    <form action={formAction} className="grid gap-3 max-w-md">
      <label className="grid gap-1">
        Başlık
        <input
          name="baslik"
          defaultValue={d?.baslik}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-600"
        />
        {h?.baslik && (
          <span className="text-sm text-red-600">{h.baslik[0]}</span>
        )}
      </label>

      <label className="grid gap-1">
        Açıklama
        <textarea
          name="aciklama"
          defaultValue={d?.aciklama}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-600"
        />
        {h?.aciklama && (
          <span className="text-sm text-red-600">{h.aciklama[0]}</span>
        )}
      </label>

      <label className="grid gap-1">
        XP
        <input
          name="xp"
          type="number"
          defaultValue={d?.xp}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-600"
        />
        {h?.xp && <span className="text-sm text-red-600">{h.xp[0]}</span>}
      </label>

      <label className="grid gap-1">
        Zorluk
        <select
          name="zorluk"
          defaultValue={d?.zorluk ?? "kolay"}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-600"
        >
          <option value="kolay">Kolay</option>
          <option value="orta">Orta</option>
          <option value="zor">Zor</option>
        </select>
      </label>

      <label className="flex items-center gap-2">
        <input
          name="aktif"
          type="checkbox"
          defaultChecked={(d?.aktif ?? "on") === "on"}
        />{" "}
        Aktif
      </label>

      {durum.mesaj && <p className="text-red-600">{durum.mesaj}</p>}

      <button
        disabled={bekliyor}
        className="bg-blue-600 text-white p-2 rounded disabled:opacity-50 cursor-pointer"
      >
        {bekliyor ? "Kaydediliyor…" : dugme}
      </button>
    </form>
  );
}
