import InventarisClient from '@/app/components/InventarisClient';

export default function HalamanUtama() {
  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Inventaris barang</h1>
        <p className="mt-1 text-sm text-stone-600">
          Kelola stok barang toko. Data dibaca dan diubah lewat API sendiri di /api/barang.
        </p>
      </div>

      {/* Bagian interaktif dipisah ke Client Component */}
      <InventarisClient />
    </section>
  );
}