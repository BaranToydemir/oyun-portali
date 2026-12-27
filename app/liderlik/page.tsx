import { liderlikTablosu } from "@/lib/tamamlama";

export const dynamic = "force-dynamic";

export default async function LiderlikSayfasi() {
  const siralama = await liderlikTablosu();

  return (
    <main className="p-6 space-y-4 max-w-2xl">
      <h1 className="text-2xl font-bold">Liderlik Tablosu</h1>
      {siralama.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Henüz kayıtlı oyuncu yok.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b dark:border-slate-700">
              <tr>
                <th className="py-2">#</th>
                <th>Oyuncu</th>
                <th>Tamamlanan Görev</th>
                <th className="text-right">Toplam XP</th>
              </tr>
            </thead>
            <tbody>
              {siralama.map((oyuncu, i) => (
                <tr
                  key={oyuncu.id}
                  className="border-b dark:border-slate-800"
                >
                  <td className="py-2 font-semibold">{i + 1}</td>
                  <td>{oyuncu.ad}</td>
                  <td>{oyuncu.tamamlananSayisi}</td>
                  <td className="text-right font-medium">
                    {oyuncu.toplamXp} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
