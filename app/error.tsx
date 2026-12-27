"use client";

// Ayrıntı kullanıcıya gösterilmez; digest kodu sunucu günlüğündeki kaydı bulmaya yarar
export default function UygulamaHatasi({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="p-6 space-y-3">
      <h2 className="text-lg font-bold">Bir şeyler ters gitti</h2>
      <p className="text-sm text-slate-500">
        Hata kodu: {error.digest ?? "bilinmiyor"}
      </p>
      <button
        onClick={() => reset()}
        className="border px-3 py-1 rounded dark:border-slate-600 cursor-pointer"
      >
        Tekrar dene
      </button>
    </div>
  );
}
