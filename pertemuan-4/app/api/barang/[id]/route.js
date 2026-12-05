import { NextResponse } from 'next/server';
import { getSemuaBarang, setSemuaBarang, periksaBarang } from '@/lib/barangStore';

function tidakDitemukan(id) {
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
    { status: 404 }
  );
}

// GET /api/barang/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const barang = getSemuaBarang().find((b) => b.id === Number(id));

  if (!barang) return tidakDitemukan(id);
  return NextResponse.json({ data: barang }, { status: 200 });
}

// PATCH /api/barang/:id (boleh mengubah sebagian field: nama, kategori, harga, stok)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const barang = getSemuaBarang().find((b) => b.id === Number(id));

  if (!barang) return tidakDitemukan(id);

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  const { data, galat } = periksaBarang(body, true);
  if (galat.length > 0) {
    return NextResponse.json({ pesan: 'Validasi gagal.', galat }, { status: 400 });
  }
  if (Object.keys(data).length === 0) {
    return NextResponse.json(
      { pesan: 'Tidak ada data yang diubah. Kirim nama, kategori, harga, atau stok.' },
      { status: 400 }
    );
  }

  Object.assign(barang, data);
  return NextResponse.json(
    { pesan: 'Data barang berhasil diperbarui.', data: barang },
    { status: 200 }
  );
}

// DELETE /api/barang/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarBarang = getSemuaBarang();
  const ada = daftarBarang.some((b) => b.id === Number(id));

  if (!ada) return tidakDitemukan(id);

  setSemuaBarang(daftarBarang.filter((b) => b.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}