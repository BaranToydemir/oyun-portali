import Link from "next/link";
import { gorevleriListele } from "@/lib/gorevler";
import { istatistikler } from "@/lib/tamamlama";
import { gorevDurumDegistir } from "./actions";
import SilDugmesi from "./SilDugmesi";

export default async function YonetimSayfasi() {
  // İki bağımsız sorgu aynı anda
  const [ist, gorevler] = await Promise.all([
    istatistikler(),
    gorevleriListele(),
  ]);

  const kartlar = [
    ["Kullanıcı", ist.oyuncu],
    ["Görev", ist.gorev],
    ["Tamamlama", ist.tamamlama],
    ["Dağıtılan XP", ist.dagitilanXp],
  ] as const;

  return (
    <main className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {kartlar.map(([ad, deger]) => (
          <div
            key={ad}
            className="rounded-lg border p-4 dark:border-slate-700"
          >
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {ad}
            </div>
            <div className="text-2xl font-bold">{deger}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Görevler</h1>
        <Link
          href="/gorevler/yeni"
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
        >
          + Yeni görev
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b dark:border-slate-700">
            <tr>
              <th className="py-2">Başlık</th>
              <th>Zorluk</th>
              <th>XP</th>
              <th>Durum</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {gorevler.map((g) => (
              <tr key={g.id} className="border-b dark:border-slate-800">
                <td className="py-2">{g.baslik}</td>
                <td>{g.zorluk}</td>
                <td>{g.xp}</td>
                <td>
                  {/* bind: id eyleme bağlanır */}
                  <form action={gorevDurumDegistir.bind(null, g.id)}>
                    <button
                      className={
                        g.aktif
                          ? "text-green-700 dark:text-green-400 cursor-pointer"
                          : "text-slate-400 cursor-pointer"
                      }
                    >
                      {g.aktif ? "Aktif" : "Pasif"}
                    </button>
                  </form>
                </td>
                <td className="flex gap-3 py-2 justify-end items-center">
                  <Link
                    href={`/yonetim/gorevler/${g.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Düzenle
                  </Link>
                  <SilDugmesi gorevId={g.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
