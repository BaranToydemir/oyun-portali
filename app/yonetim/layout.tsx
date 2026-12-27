import Link from "next/link";
import { yoneticiGerekli } from "@/lib/dal";

// Bu kontrol /yonetim altındaki tüm SAYFALARI korur, ama eylemleri korumaz:
// her eylem kendi yoneticiGerekli() çağrısını yapar (app/yonetim/actions.ts).
export default async function YonetimDuzeni({
  children,
}: {
  children: React.ReactNode;
}) {
  const kullanici = await yoneticiGerekli();

  return (
    <div className="p-6 space-y-6">
      <nav className="flex items-center gap-4 border-b pb-3 dark:border-slate-700">
        <span className="font-bold">Yönetim</span>
        <Link href="/yonetim" className="text-blue-600 hover:underline">
          Görevler
        </Link>
        <Link
          href="/yonetim/kullanicilar"
          className="text-blue-600 hover:underline"
        >
          Kullanıcılar
        </Link>
        <span className="ml-auto text-sm text-slate-500 dark:text-slate-400">
          {kullanici.ad}
        </span>
      </nav>
      {children}
    </div>
  );
}
