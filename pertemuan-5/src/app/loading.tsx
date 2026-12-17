// Ditampilkan otomatis selama halaman mengambil data dari Supabase
export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <p className="animate-pulse text-sm text-stone-700">
        Sedang mengambil data dari database...
      </p>
      <div className="h-20 animate-pulse bg-stone-200" />
      <div className="h-32 animate-pulse bg-stone-200" />
      <div className="h-24 animate-pulse bg-stone-200" />
    </main>
  );
}
