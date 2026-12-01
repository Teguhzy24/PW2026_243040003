'use client';

import { useState } from 'react';
import Link from 'next/link';
import formatRupiah from '@/lib/formatRupiah';

export default function FilterProduk({ daftarProduk }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  // Daftar kategori diambil dari data, lalu ditambah pilihan "Semua"
  const daftarKategori = ['Semua', ...new Set(daftarProduk.map((p) => p.kategori))];

  const produkTampil =
    kategoriAktif === 'Semua'
      ? daftarProduk
      : daftarProduk.filter((p) => p.kategori === kategoriAktif);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`cursor-pointer border px-3 py-1.5 text-sm ${
              kategoriAktif === kategori
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-400 bg-white text-stone-700 hover:border-stone-900'
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-stone-600">
        Menampilkan {produkTampil.length} produk
      </p>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {produkTampil.map((produk) => (
          <div key={produk.id} className="border border-stone-300 bg-white p-4">
            <p className="text-xs text-stone-500">{produk.kategori}</p>
            <h2 className="mt-1 text-lg font-semibold">{produk.nama}</h2>
            <p className="mt-1 font-medium">{formatRupiah(produk.harga)}</p>
            <p
              className={`mt-1 text-sm ${
                produk.stok > 0 ? 'text-green-700' : 'text-red-700'
              }`}
            >
              {produk.stok > 0 ? `Stok ${produk.stok}` : 'Stok habis'}
            </p>
            <Link
              href={`/produk/${produk.id}`}
              className="mt-3 inline-block border border-stone-900 px-3 py-1.5 text-sm hover:bg-stone-900 hover:text-white"
            >
              Lihat detail
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}