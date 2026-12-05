import { NextResponse } from 'next/server';
import { getSemuaBarang, setSemuaBarang, periksaBarang } from '@/lib/barangStore';

// GET /api/barang, /api/barang?cari=phone, atau /api/barang?kategori=Laptop
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaBarang();

  if (kataKunci) {
    hasil = hasil.filter((b) => b.nama.toLowerCase().includes(kataKunci));
  }
  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter((b) => b.kategori.toLowerCase() === kategori.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/barang untuk menambah barang baru
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  const { data, galat } = periksaBarang(body);
  if (galat.length > 0) {
    return NextResponse.json({ pesan: 'Validasi gagal.', galat }, { status: 400 });
  }

  const daftarBarang = getSemuaBarang();
  const idBaru = daftarBarang.length > 0 ? Math.max(...daftarBarang.map((b) => b.id)) + 1 : 1;

  const barangBaru = { id: idBaru, ...data };
  setSemuaBarang([...daftarBarang, barangBaru]);

  return NextResponse.json(
    { pesan: 'Barang berhasil ditambahkan.', data: barangBaru },
    { status: 201 }
  );
}