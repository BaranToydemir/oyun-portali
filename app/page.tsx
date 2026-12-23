import Link from "next/link";

export default function AnaSayfa() {
  return (
    <main className="p-6 max-w-4xl mx-auto space-y-6">
      <section className="p-6 rounded-lg bg-slate-100 dark:bg-slate-800 space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Oyun Portalına Hoş Geldiniz
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Dijital Oyun Geliştirme dersi kapsamında Tailwind CSS ve Next.js App
          Router ile geliştirilen responsive ve koyu tema destekli oyun tanıtım
          portalı.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/oyunlar"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Oyunları Keşfet
          </Link>
          <Link
            href="/hakkinda"
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            Hakkında
          </Link>
        </div>
      </section>
    </main>
  );
}
