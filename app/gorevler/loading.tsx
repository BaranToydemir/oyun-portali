// Sayfanın verisi gelene kadar anında gösterilir
export default function Yukleniyor() {
  return (
    <main className="p-6 space-y-2 max-w-xl animate-pulse">
      <div className="h-8 w-40 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-16 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-16 rounded bg-slate-200 dark:bg-slate-700" />
    </main>
  );
}
