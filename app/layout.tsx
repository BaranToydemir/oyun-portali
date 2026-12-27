import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import TemaSaglayici from "./components/TemaSaglayici";
import TemaButonu from "./components/TemaButonu";

export const metadata: Metadata = {
  title: "Oyun Portalı",
  description: "Web Programlama dersi Oyun Portalı uygulaması",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
        <TemaSaglayici>
          <nav className="flex flex-wrap items-center justify-between gap-4 p-4 border-b dark:border-slate-700">
            <Link href="/" className="text-lg font-bold">
              Oyun Portalı
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="hover:underline">
                Ana Sayfa
              </Link>
              <Link href="/oyunlar" className="hover:underline">
                Oyunlar
              </Link>
              <Link href="/gorevler" className="hover:underline">
                Görevler
              </Link>
              <Link href="/liderlik" className="hover:underline">
                Liderlik
              </Link>
              <Link href="/yonetim" className="hover:underline">
                Yönetim
              </Link>
              <Link href="/hakkinda" className="hover:underline">
                Hakkında
              </Link>
              <Link href="/profil" className="hover:underline">
                Profil
              </Link>
              <Link href="/giris" className="hover:underline">
                Giriş
              </Link>
              <TemaButonu />
            </div>
          </nav>
          {children}
        </TemaSaglayici>
      </body>
    </html>
  );
}
