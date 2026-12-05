import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailReferensi({ params }) {
  const { id } = await params; // Wajib await params di Next.js 16

  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: 'no-store' });

  // API publik membalas 404 jika id tidak ada
  if (res.status === 404) {
    notFound();
  }
  if (!res.ok) {
    throw new Error('Gagal mengambil detail produk dari API publik.');
  }

  const produk = await res.json();

  return (
    <section className="space-y-5">
      <Link href="/referensi" className="text-sm hover:underline">
        &larr; Kembali ke referensi
      </Link>

      <article className="border border-stone-300 bg-white p-6">
        <p className="text-xs text-stone-500">{produk.brand ?? produk.category}</p>
        <h1 className="mt-1 text-2xl font-bold">{produk.title}</h1>
        <p className="mt-2 text-lg">USD {produk.price}</p>
        <p className="mt-1 text-sm text-stone-600">
          Rating: {produk.rating} | Stok: {produk.stock}
        </p>

        <p className="mt-4 text-stone-700">{produk.description}</p>

        <h2 className="mt-5 font-semibold">Tag</h2>
        <ul className="mt-2 flex flex-wrap gap-2 text-sm">
          {produk.tags.map((tag) => (
            <li key={tag} className="border border-stone-400 px-2 py-1">
              {tag}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}