"use client";

import { useActionState } from "react";
import { tamamla, type TamamlaDurumu } from "./actions";

export default function TamamlaDugmesi({ gorevId }: { gorevId: number }) {
  // bind: görev id'si eyleme bağlanır; formda gizli bir alan yoktur
  const [durum, formAction, bekliyor] = useActionState<TamamlaDurumu, FormData>(
    tamamla.bind(null, gorevId),
    {}
  );

  return (
    <form action={formAction} className="flex items-center gap-2">
      <button
        disabled={bekliyor}
        className="text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded disabled:opacity-50 cursor-pointer"
      >
        {bekliyor ? "…" : "Tamamla"}
      </button>
      {durum.mesaj && (
        <span aria-live="polite" className="text-sm">
          {durum.mesaj}
        </span>
      )}
    </form>
  );
}
