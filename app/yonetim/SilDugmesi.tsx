"use client";

import { useState } from "react";
import { gorevKaldir } from "./actions";

// Ödev 2: confirm() kullanmadan iki adımlı silme onayı
export default function SilDugmesi({ gorevId }: { gorevId: number }) {
  const [onayBekliyor, setOnayBekliyor] = useState(false);

  if (!onayBekliyor) {
    return (
      <button
        type="button"
        onClick={() => setOnayBekliyor(true)}
        className="text-red-600 hover:underline cursor-pointer"
      >
        Sil
      </button>
    );
  }

  return (
    <form
      action={gorevKaldir.bind(null, gorevId)}
      className="inline-flex items-center gap-2"
    >
      <span className="text-xs text-slate-500 dark:text-slate-400">
        Emin misin?
      </span>
      <button
        type="submit"
        className="text-xs bg-red-600 hover:bg-red-700 text-white px-2 py-0.5 rounded cursor-pointer"
      >
        Evet, sil
      </button>
      <button
        type="button"
        onClick={() => setOnayBekliyor(false)}
        className="text-xs text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
      >
        Vazgeç
      </button>
    </form>
  );
}
