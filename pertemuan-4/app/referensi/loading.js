export default function LoadingReferensi() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm text-stone-700">
        Sedang mengambil data gadget dari API publik...
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 animate-pulse bg-stone-200" />
        ))}
      </div>
    </div>
  );
}