import Link from "next/link";
import { gorevleriListele } from "@/lib/gorevler";
import { girisGerekli } from "@/lib/dal";
import { tamamlananGorevIdleri } from "@/lib/tamamlama";
import TamamlaDugmesi from "./TamamlaDugmesi";

export default async function GorevlerSayfasi() {
  const kullanici = await girisGerekli();
  // Birbirinden bağımsız iki sorgu: sırayla değil aynı anda
  const [gorevler, tamamlananlar] = await Promise.all([
    gorevleriListele({ aktif: true }),
    tamamlananGorevIdleri(kullanici.id),
  ]);

  return (
    <main className="p-6 space-y-4 max-w-xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Görevler</h1>
        {kullanici.rol === "yonetici" && (
          <Link href="/yonetim" className="text-blue-600 hover:underline">
            Yönetim paneli
          </Link>
        )}
      </div>
      <ul className="space-y-2">
        {gorevler.map((g) => (
          <li
            key={g.id}
            className="p-3 rounded-lg border dark:border-slate-700 flex items-center justify-between gap-4"
          >
            <div>
              <div className="font-semibold">{g.baslik}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                {g.zorluk} · {g.xp} XP
              </div>
            </div>
            {tamamlananlar.has(g.id) ? (
              <span className="text-sm text-green-700 dark:text-green-400">
                ✓ Tamamlandı
              </span>
            ) : (
              <TamamlaDugmesi gorevId={g.id} />
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
