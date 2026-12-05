import Link from 'next/link';

export default async function HalamanReferensi() {
  // Mengambil data dari API publik gratis di Server Component
  const res = await fetch('https://dummyjson.com/products/category/smartphones?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik DummyJSON.');
  }

  const hasil = await res.json();
  const daftarProduk = hasil.products;

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Referensi gadget</h1>
        <p className="mt-1 text-sm text-stone-600">
          Data diambil langsung di Server Component dari dummyjson.com/products.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {daftarProduk.map((produk) => (
          <article key={produk.id} className="border border-stone-300 bg-white p-4">
            <p className="text-xs text-stone-500">{produk.brand ?? produk.category}</p>
            <h2 className="mt-1 font-semibold">{produk.title}</h2>
            <p className="mt-1 text-sm">USD {produk.price}</p>
            <p className="mt-1 text-xs text-stone-600">
              Rating: {produk.rating} | Stok: {produk.stock}
            </p>
            <Link
              href={`/referensi/${produk.id}`}
              className="mt-3 inline-block border border-stone-900 px-3 py-1.5 text-sm hover:bg-stone-900 hover:text-white"
            >
              Lihat detail
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}