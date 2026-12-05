export default function LoadingDetailReferensi() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm text-stone-700">
        Sedang mengambil detail produk dari API publik...
      </p>
      <div className="h-48 animate-pulse bg-stone-200" />
    </div>
  );
}