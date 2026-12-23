import { girisGerekli } from "@/lib/dal";
import { kullaniciTamamlananlariGetir } from "@/lib/kullanicilar";
import { cikisYap } from "../hesap/actions";

export default async function ProfilSayfasi() {
  const kullanici = await girisGerekli(); // proxy olsa da olmasa da kontrol burada
  const tamamlananlar = await kullaniciTamamlananlariGetir(kullanici.id);
  const toplamXp = tamamlananlar.reduce((toplam, g) => toplam + g.xp, 0);

  return (
    <main className="p-6 space-y-6 max-w-xl">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Merhaba, {kullanici.ad}</h1>
        <p>
          Rolün:{" "}
          <b>{kullanici.rol === "yonetici" ? "Yönetici" : "Oyuncu"}</b>
        </p>
        <p>
          Toplam XP: <b>{toplamXp} XP</b>
        </p>
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Tamamlanan Görevler</h2>
        {tamamlananlar.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Henüz tamamlanan görev yok.
          </p>
        ) : (
          <ul className="space-y-2">
            {tamamlananlar.map((g) => (
              <li
                key={g.gorevId}
                className="p-3 rounded-lg border dark:border-slate-700 flex items-center justify-between"
              >
                <span>{g.baslik}</span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  +{g.xp} XP
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <form action={cikisYap}>
        <button className="border px-4 py-2 rounded dark:border-slate-600 cursor-pointer">
          Çıkış yap
        </button>
      </form>
    </main>
  );
}
