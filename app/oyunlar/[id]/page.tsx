import Link from "next/link";
import { notFound } from "next/navigation";
import { oyunGetir } from "@/lib/oyunlar";

export default async function OyunDetay({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const oyun = await oyunGetir(Number(id));
  if (!oyun) notFound();

  return (
    <main className="p-6 space-y-3">
      <h1 className="text-3xl font-bold">{oyun.baslik}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Tür: {oyun.tur}
      </p>
      <p>{oyun.aciklama}</p>
      <div className="pt-2">
        <Link href="/oyunlar" className="text-blue-600 hover:underline text-sm">
          ← Oyun listesine dön
        </Link>
      </div>
    </main>
  );
}
