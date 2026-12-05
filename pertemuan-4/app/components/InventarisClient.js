'use client';

import { useEffect, useState } from 'react';

const KATEGORI_FORM = ['Smartphone', 'Laptop', 'Audio', 'Aksesori'];
const KATEGORI_FILTER = ['Semua', ...KATEGORI_FORM];

function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

// Mengambil pesan dari respon API. Jika ada daftar galat validasi, ikut ditampilkan
function ambilPesan(json, cadangan) {
  if (!json) return cadangan;
  const detail = Array.isArray(json.galat) ? ' ' + json.galat.join(' ') : '';
  return (json.pesan || cadangan) + detail;
}

export default function InventarisClient() {
  const [daftarBarang, setDaftarBarang] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');

  // State untuk formulir tambah
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Smartphone');
  const [harga, setHarga] = useState('');
  const [stok, setStok] = useState('');

  // State untuk edit harga dan stok pada satu baris
  const [idEdit, setIdEdit] = useState(null);
  const [hargaEdit, setHargaEdit] = useState('');
  const [stokEdit, setStokEdit] = useState('');

  const [loading, setLoading] = useState(true);
  const [pesan, setPesan] = useState(null); // { jenis: 'sukses' | 'galat', teks: '...' }

  async function muatBarang(kata = cari, kat = filterKategori) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      const res = await fetch(`/api/barang?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar barang.');
      const json = await res.json();
      setDaftarBarang(json.data);
    } catch (err) {
      setPesan({ jenis: 'galat', teks: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/barang');
        if (!res.ok) throw new Error('Gagal memuat daftar barang.');
        const json = await res.json();
        setDaftarBarang(json.data);
      } catch (err) {
        setPesan({ jenis: 'galat', teks: err.message });
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesan(null);

    const res = await fetch('/api/barang', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, kategori, harga: Number(harga), stok: Number(stok) }),
    });
    const json = await res.json();

    if (!res.ok) {
      setPesan({ jenis: 'galat', teks: ambilPesan(json, 'Gagal menambahkan barang.') });
      return;
    }

    setPesan({ jenis: 'sukses', teks: json.pesan });
    setNama('');
    setHarga('');
    setStok('');
    muatBarang(cari, filterKategori);
  }

  function mulaiEdit(barang) {
    setIdEdit(barang.id);
    setHargaEdit(String(barang.harga));
    setStokEdit(String(barang.stok));
    setPesan(null);
  }

  async function handleSimpanEdit(id) {
    const res = await fetch(`/api/barang/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ harga: Number(hargaEdit), stok: Number(stokEdit) }),
    });
    const json = await res.json();

    if (!res.ok) {
      setPesan({ jenis: 'galat', teks: ambilPesan(json, 'Gagal memperbarui barang.') });
      return;
    }

    setPesan({ jenis: 'sukses', teks: json.pesan });
    setIdEdit(null);
    muatBarang(cari, filterKategori);
  }

  async function handleHapus(barang) {
    if (!window.confirm(`Hapus "${barang.nama}" dari inventaris?`)) return;

    const res = await fetch(`/api/barang/${barang.id}`, { method: 'DELETE' });
    const json = await res.json();

    setPesan({
      jenis: res.ok ? 'sukses' : 'galat',
      teks: ambilPesan(json, 'Gagal menghapus barang.'),
    });
    muatBarang(cari, filterKategori);
  }

  function handleCari(e) {
    setCari(e.target.value);
    muatBarang(e.target.value, filterKategori);
  }

  function handleFilter(kat) {
    setFilterKategori(kat);
    muatBarang(cari, kat);
  }

  const totalUnit = daftarBarang.reduce((total, b) => total + b.stok, 0);
  const stokHabis = daftarBarang.filter((b) => b.stok === 0).length;

  return (
    <div className="space-y-6">
      {/* Ringkasan */}
      <div className="grid grid-cols-3 border border-stone-300 bg-white text-sm">
        <div className="border-r border-stone-300 p-3">
          <p className="text-stone-500">Jenis barang</p>
          <p className="text-lg font-bold">{daftarBarang.length}</p>
        </div>
        <div className="border-r border-stone-300 p-3">
          <p className="text-stone-500">Total unit</p>
          <p className="text-lg font-bold">{totalUnit}</p>
        </div>
        <div className="p-3">
          <p className="text-stone-500">Stok habis</p>
          <p className={`text-lg font-bold ${stokHabis > 0 ? 'text-red-700' : ''}`}>{stokHabis}</p>
        </div>
      </div>

      {/* Formulir tambah */}
      <form onSubmit={handleTambah} className="border border-stone-300 bg-white p-4">
        <h2 className="font-semibold">Tambah barang</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="nama" className="block text-sm text-stone-600">Nama barang</label>
            <input
              id="nama"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Nexora Speaker Mini"
              className="mt-1 w-full border border-stone-400 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="kategori" className="block text-sm text-stone-600">Kategori</label>
            <select
              id="kategori"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="mt-1 w-full border border-stone-400 bg-white px-3 py-2 text-sm"
            >
              {KATEGORI_FORM.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="harga" className="block text-sm text-stone-600">Harga (Rp)</label>
            <input
              id="harga"
              type="number"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              placeholder="0"
              className="mt-1 w-full border border-stone-400 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="stok" className="block text-sm text-stone-600">Stok</label>
            <input
              id="stok"
              type="number"
              value={stok}
              onChange={(e) => setStok(e.target.value)}
              placeholder="0"
              className="mt-1 w-full border border-stone-400 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          className="mt-4 cursor-pointer bg-stone-900 px-5 py-2 text-sm text-white hover:bg-stone-700"
        >
          Simpan
        </button>
      </form>

      {/* Pesan dari API */}
      {pesan && (
        <p
          className={`border px-3 py-2 text-sm ${
            pesan.jenis === 'sukses'
              ? 'border-green-700 bg-green-50 text-green-800'
              : 'border-red-700 bg-red-50 text-red-800'
          }`}
        >
          {pesan.teks}
        </p>
      )}

      {/* Pencarian dan filter */}
      <div className="space-y-3">
        <input
          value={cari}
          onChange={handleCari}
          placeholder="Cari nama barang..."
          className="w-full border border-stone-400 bg-white px-3 py-2 text-sm"
        />
        <div className="flex flex-wrap gap-2">
          {KATEGORI_FILTER.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => handleFilter(k)}
              className={`cursor-pointer border px-3 py-1.5 text-sm ${
                filterKategori === k
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-400 bg-white hover:border-stone-900'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Tabel barang */}
      <div className="overflow-x-auto border border-stone-300 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-300 bg-stone-100 text-left">
            <tr>
              <th className="px-3 py-2">Nama</th>
              <th className="px-3 py-2">Kategori</th>
              <th className="px-3 py-2">Harga</th>
              <th className="px-3 py-2">Stok</th>
              <th className="px-3 py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="px-3 py-4 text-stone-500">Memuat data...</td>
              </tr>
            )}
            {!loading && daftarBarang.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-4 text-stone-500">Tidak ada barang yang cocok.</td>
              </tr>
            )}
            {!loading &&
              daftarBarang.map((barang) => (
                <tr key={barang.id} className="border-b border-stone-200 last:border-b-0">
                  <td className="px-3 py-2">{barang.nama}</td>
                  <td className="px-3 py-2">{barang.kategori}</td>
                  {idEdit === barang.id ? (
                    <>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          value={hargaEdit}
                          onChange={(e) => setHargaEdit(e.target.value)}
                          aria-label="Harga baru"
                          className="w-28 border border-stone-400 px-2 py-1"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          value={stokEdit}
                          onChange={(e) => setStokEdit(e.target.value)}
                          aria-label="Stok baru"
                          className="w-16 border border-stone-400 px-2 py-1"
                        />
                      </td>
                      <td className="space-x-2 px-3 py-2">
                        <button
                          onClick={() => handleSimpanEdit(barang.id)}
                          className="cursor-pointer border border-stone-900 px-2 py-1 hover:bg-stone-900 hover:text-white"
                        >
                          Simpan
                        </button>
                        <button
                          onClick={() => setIdEdit(null)}
                          className="cursor-pointer border border-stone-400 px-2 py-1 hover:border-stone-900"
                        >
                          Batal
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-3 py-2">{formatRupiah(barang.harga)}</td>
                      <td className={`px-3 py-2 ${barang.stok === 0 ? 'text-red-700' : ''}`}>
                        {barang.stok === 0 ? 'Habis' : barang.stok}
                      </td>
                      <td className="space-x-2 px-3 py-2">
                        <button
                          onClick={() => mulaiEdit(barang)}
                          className="cursor-pointer border border-stone-400 px-2 py-1 hover:border-stone-900"
                        >
                          Ubah
                        </button>
                        <button
                          onClick={() => handleHapus(barang)}
                          className="cursor-pointer border border-red-700 px-2 py-1 text-red-700 hover:bg-red-700 hover:text-white"
                        >
                          Hapus
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}