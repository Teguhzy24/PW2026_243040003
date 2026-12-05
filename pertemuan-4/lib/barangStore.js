// Penyimpanan data di memori server (globalThis agar tidak ter-reset saat Hot Reload)
export const DAFTAR_KATEGORI = ['Smartphone', 'Laptop', 'Audio', 'Aksesori'];

const dataAwal = [
  { id: 1, nama: 'Nexora Phone X1', kategori: 'Smartphone', harga: 3499000, stok: 14 },
  { id: 2, nama: 'Nexora Book 14', kategori: 'Laptop', harga: 8750000, stok: 4 },
  { id: 3, nama: 'Nexora Buds S', kategori: 'Audio', harga: 399000, stok: 32 },
  { id: 4, nama: 'Charger Nexora 65W', kategori: 'Aksesori', harga: 245000, stok: 0 },
];

if (!globalThis.daftarBarangStore) {
  globalThis.daftarBarangStore = dataAwal.map((barang) => ({ ...barang }));
}

export function getSemuaBarang() {
  return globalThis.daftarBarangStore;
}

export function setSemuaBarang(daftarBaru) {
  globalThis.daftarBarangStore = daftarBaru;
}

// Mengubah nilai menjadi angka. Teks kosong, null, dan boolean dianggap tidak valid (NaN)
function keAngka(nilai) {
  if (typeof nilai === 'number') return nilai;
  if (typeof nilai === 'string' && nilai.trim() !== '') return Number(nilai);
  return NaN;
}

// Validasi input untuk POST (parsial = false) dan PATCH (parsial = true).
// Mengembalikan { data, galat }. Jika galat tidak kosong, input harus ditolak dengan 400.
export function periksaBarang(body, parsial = false) {
  const data = {};
  const galat = [];

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { data, galat: ['Body harus berupa objek JSON.'] };
  }

  const dikirim = (kunci) => body[kunci] !== undefined;

  if (!parsial || dikirim('nama')) {
    const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
    if (nama === '') galat.push('Nama barang wajib diisi.');
    else data.nama = nama;
  }

  if (!parsial || dikirim('kategori')) {
    if (!DAFTAR_KATEGORI.includes(body.kategori)) {
      galat.push(`Kategori harus salah satu dari: ${DAFTAR_KATEGORI.join(', ')}.`);
    } else {
      data.kategori = body.kategori;
    }
  }

  if (!parsial || dikirim('harga')) {
    const harga = keAngka(body.harga);
    if (!Number.isFinite(harga) || harga <= 0) galat.push('Harga harus berupa angka lebih dari 0.');
    else data.harga = harga;
  }

  // Saat POST, stok boleh tidak dikirim dan otomatis menjadi 0
  if (dikirim('stok') || parsial === false) {
    const stok = dikirim('stok') ? keAngka(body.stok) : 0;
    if (!Number.isInteger(stok) || stok < 0) galat.push('Stok harus berupa bilangan bulat 0 atau lebih.');
    else data.stok = stok;
  }

  return { data, galat };
}