import Link from 'next/link';
import { daftarProduk } from '@/data/produk';
import formatRupiah from '@/lib/formatRupiah';

export default function BerandaPage() {
  // Ambil 3 produk pertama sebagai produk unggulan
  const produkUnggulan = daftarProduk.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="border border-stone-300 bg-white p-8">
        <h1 className="text-3xl font-bold">Selamat datang di NEXORA</h1>
        <p className="mt-3 max-w-xl text-stone-600">
          Toko gadget untuk mahasiswa dan pekerja: smartphone, laptop, audio, dan
          aksesori dengan garansi resmi. Lihat katalognya dan cek stok sebelum
          datang ke toko.
        </p>
        <Link
          href="/produk"
          className="mt-5 inline-block bg-stone-900 px-5 py-2.5 text-sm text-white hover:bg-stone-700"
        >
          Lihat semua produk
        </Link>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Produk unggulan</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {produkUnggulan.map((produk) => (
            <Link
              key={produk.id}
              href={`/produk/${produk.id}`}
              className="border border-stone-300 bg-white p-4 hover:border-stone-900"
            >
              <p className="text-xs text-stone-500">{produk.kategori}</p>
              <h3 className="mt-1 font-semibold">{produk.nama}</h3>
              <p className="mt-1 text-sm">{formatRupiah(produk.harga)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}