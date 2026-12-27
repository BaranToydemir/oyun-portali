import { kullanicilariListele } from "@/lib/kullanicilar";
import { mevcutKullanici } from "@/lib/dal";
import { rolGuncelle } from "../actions";

export default async function KullanicilarSayfasi() {
  const [kullanicilar, ben] = await Promise.all([
    kullanicilariListele(),
    mevcutKullanici(),
  ]);

  return (
    <main className="space-y-4">
      <h1 className="text-xl font-bold">Kullanıcılar</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b dark:border-slate-700">
            <tr>
              <th className="py-2">Ad</th>
              <th>E-posta</th>
              <th>XP</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            {kullanicilar.map((k) => (
              <tr key={k.id} className="border-b dark:border-slate-800">
                <td className="py-2">{k.ad}</td>
                <td>{k.eposta}</td>
                <td>{k.toplamXp}</td>
                <td>
                  {k.id === ben?.id ? (
                    <span>Yönetici (sen)</span>
                  ) : (
                    <form
                      action={rolGuncelle.bind(null, k.id)}
                      className="flex gap-2"
                    >
                      <select
                        name="rol"
                        defaultValue={k.rol}
                        className="border rounded p-1 dark:bg-slate-800 dark:border-slate-600"
                      >
                        <option value="oyuncu">Oyuncu</option>
                        <option value="yonetici">Yönetici</option>
                      </select>
                      <button className="text-blue-600 hover:underline cursor-pointer">
                        Kaydet
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
