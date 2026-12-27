import { notFound } from "next/navigation";
import { gorevGetir } from "@/lib/gorevler";
import { idOku } from "@/lib/api";
import GorevFormu from "@/app/gorevler/GorevFormu";
import { gorevDuzenle } from "../../actions";

export default async function GorevDuzenleSayfasi({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = idOku((await params).id);
  const gorev = id ? await gorevGetir(id) : undefined;
  if (!gorev) notFound();

  return (
    <main className="space-y-4">
      <h1 className="text-xl font-bold">Görevi düzenle</h1>
      <GorevFormu
        eylem={gorevDuzenle.bind(null, gorev.id)}
        baslangic={{
          baslik: gorev.baslik,
          aciklama: gorev.aciklama,
          xp: String(gorev.xp),
          zorluk: gorev.zorluk,
          aktif: gorev.aktif ? "on" : "",
        }}
        dugme="Değişiklikleri kaydet"
      />
    </main>
  );
}
