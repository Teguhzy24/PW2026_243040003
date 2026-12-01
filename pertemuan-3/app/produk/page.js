import { daftarProduk } from '@/data/produk';
import FilterProduk from '@/components/FilterProduk';

export default function ProdukPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Katalog produk</h1>
      <p className="mb-5 mt-1 text-sm text-stone-600">
        Pilih kategori untuk menyaring produk, lalu buka detailnya.
      </p>

      {/* Halaman ini Server Component; bagian interaktifnya ada di FilterProduk */}
      <FilterProduk daftarProduk={daftarProduk} />
    </div>
  );
}