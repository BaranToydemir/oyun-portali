import { yoneticiGerekli } from "@/lib/dal";
import GorevFormu from "../GorevFormu";
import { gorevEkle } from "../actions";

export default async function YeniGorevSayfasi() {
  await yoneticiGerekli();

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Yeni görev</h1>
      <GorevFormu eylem={gorevEkle} dugme="Görevi ekle" />
    </main>
  );
}
