"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Mengubah teks "2026-12-20" dari input tanggal menjadi objek Date (null jika tidak valid)
function bacaTanggal(nilai: FormDataEntryValue | null): Date | null {
  const teks = String(nilai || "").trim();
  if (!teks) return null;
  const tanggal = new Date(teks);
  return Number.isNaN(tanggal.getTime()) ? null : tanggal;
}

// 1. READ: ambil daftar tugas, bisa difilter dengan kata kunci (judul atau mata kuliah)
export async function getTugas(kataKunci?: string) {
  const q = (kataKunci || "").trim();

  return await prisma.tugas.findMany({
    where: q
      ? {
          OR: [
            { judul: { contains: q, mode: "insensitive" } },
            { matkul: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
    // tugas yang belum selesai di atas, lalu urut dari tenggat terdekat
    orderBy: [{ selesai: "asc" }, { tenggat: "asc" }],
  });
}

// READ: jumlah seluruh tugas dan yang sudah selesai (untuk kartu ringkasan)
export async function getRingkasan() {
  const [total, selesai] = await Promise.all([
    prisma.tugas.count(),
    prisma.tugas.count({ where: { selesai: true } }),
  ]);
  return { total, selesai, belum: total - selesai };
}

// 2. CREATE: simpan tugas baru
export async function createTugas(formData: FormData) {
  const judul = String(formData.get("judul") || "").trim();
  const matkul = String(formData.get("matkul") || "").trim() || "Umum";
  const tenggat = bacaTanggal(formData.get("tenggat"));

  if (!judul || !tenggat) return;

  await prisma.tugas.create({
    data: { judul, matkul, tenggat },
  });

  revalidatePath("/");
}

// 3. UPDATE: ubah judul, mata kuliah, tenggat, dan status berdasarkan ID
export async function updateTugas(formData: FormData) {
  const id = Number(formData.get("id"));
  const judul = String(formData.get("judul") || "").trim();
  const matkul = String(formData.get("matkul") || "").trim() || "Umum";
  const tenggat = bacaTanggal(formData.get("tenggat"));
  const selesai = formData.get("selesai") === "on"; // checkbox: "on" jika dicentang

  if (!id || !judul || !tenggat) return;

  await prisma.tugas.update({
    where: { id },
    data: { judul, matkul, tenggat, selesai },
  });

  revalidatePath("/");
}

// UPDATE (cepat): balikkan status selesai dengan satu klik
export async function toggleSelesai(formData: FormData) {
  const id = Number(formData.get("id"));
  const selesaiSekarang = formData.get("selesai") === "true";

  if (!id) return;

  await prisma.tugas.update({
    where: { id },
    data: { selesai: !selesaiSekarang },
  });

  revalidatePath("/");
}

// 4. DELETE: hapus tugas berdasarkan ID
export async function deleteTugas(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.tugas.delete({
    where: { id },
  });

  revalidatePath("/");
}
