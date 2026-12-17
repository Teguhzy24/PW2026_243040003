import Link from "next/link";
import {
  createTugas,
  deleteTugas,
  getRingkasan,
  getTugas,
  toggleSelesai,
  updateTugas,
} from "./actions";

function formatTanggal(tanggal: Date) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Nilai untuk <input type="date">, contoh: 2026-12-20
function untukInput(tanggal: Date) {
  return tanggal.toISOString().slice(0, 10);
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams; // Di Next.js 16, searchParams berupa Promise
  const kataKunci = (q || "").trim();

  const [daftarTugas, ringkasan] = await Promise.all([
    getTugas(kataKunci),
    getRingkasan(),
  ]);

  const hariIni = new Date();
  hariIni.setUTCHours(0, 0, 0, 0);

  return (
    <main className="mx-auto max-w-2xl space-y-5 px-4 py-8">
      <header>
        <h1 className="text-2xl font-bold">Daftar tugas kuliah</h1>
        <p className="mt-1 text-sm text-stone-600">
          Data tersimpan permanen di database Supabase lewat Prisma ORM.
        </p>
      </header>

      {/* Kartu ringkasan */}
      <section className="grid grid-cols-3 border border-stone-300 bg-white text-sm">
        <div className="p-3">
          <p className="text-stone-500">Semua tugas</p>
          <p className="text-lg font-bold">{ringkasan.total}</p>
        </div>
        <div className="border-l border-stone-300 p-3">
          <p className="text-stone-500">Belum selesai</p>
          <p className="text-lg font-bold text-red-700">{ringkasan.belum}</p>
        </div>
        <div className="border-l border-stone-300 p-3">
          <p className="text-stone-500">Selesai</p>
          <p className="text-lg font-bold text-green-700">{ringkasan.selesai}</p>
        </div>
      </section>

      {/* CREATE */}
      <form
        action={createTugas}
        className="space-y-3 border border-stone-300 bg-white p-4"
      >
        <h2 className="text-sm font-semibold">Tambah tugas</h2>
        <input
          name="judul"
          required
          placeholder="Judul tugas, contoh: Laporan Praktikum Web 5"
          className="w-full border border-stone-300 px-3 py-2 text-sm"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            name="matkul"
            placeholder="Mata kuliah (boleh kosong)"
            className="border border-stone-300 px-3 py-2 text-sm"
          />
          <input
            name="tenggat"
            type="date"
            required
            className="border border-stone-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="bg-stone-900 px-4 py-2 text-sm text-white hover:bg-stone-700"
        >
          Simpan tugas
        </button>
      </form>

      {/* SEARCH (form GET: kata kunci masuk ke URL sebagai ?q=...) */}
      <form action="/" method="get" className="flex gap-2">
        <input
          name="q"
          defaultValue={kataKunci}
          placeholder="Cari judul atau mata kuliah..."
          className="flex-1 border border-stone-300 bg-white px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="border border-stone-900 px-4 py-2 text-sm hover:bg-stone-900 hover:text-white"
        >
          Cari
        </button>
        {kataKunci && (
          <Link
            href="/"
            className="border border-stone-300 bg-white px-4 py-2 text-sm"
          >
            Reset
          </Link>
        )}
      </form>

      {/* READ + UPDATE + DELETE */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold">
          {kataKunci
            ? `Hasil pencarian "${kataKunci}" (${daftarTugas.length})`
            : `Daftar tugas (${daftarTugas.length})`}
        </h2>

        {daftarTugas.length === 0 ? (
          <p className="border border-dashed border-stone-300 bg-white p-4 text-sm text-stone-500">
            {kataKunci
              ? "Tidak ada tugas yang cocok dengan kata kunci tersebut."
              : "Belum ada tugas di database."}
          </p>
        ) : (
          daftarTugas.map((tugas) => {
            const terlambat = !tugas.selesai && tugas.tenggat < hariIni;
            return (
              <article
                key={tugas.id}
                className="space-y-3 border border-stone-300 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3
                      className={`font-semibold ${
                        tugas.selesai ? "text-stone-400 line-through" : ""
                      }`}
                    >
                      {tugas.judul}
                    </h3>
                    <p className="mt-1 text-xs text-stone-600">
                      {tugas.matkul} | Tenggat {formatTanggal(tugas.tenggat)}
                      {terlambat && (
                        <span className="ml-2 font-semibold text-red-700">
                          Terlambat
                        </span>
                      )}
                    </p>
                  </div>

                  {/* UPDATE cepat: balikkan status selesai */}
                  <form action={toggleSelesai}>
                    <input type="hidden" name="id" value={tugas.id} />
                    <input
                      type="hidden"
                      name="selesai"
                      value={String(tugas.selesai)}
                    />
                    <button
                      type="submit"
                      className={`border px-3 py-1 text-xs ${
                        tugas.selesai
                          ? "border-green-700 bg-green-50 text-green-800"
                          : "border-stone-400"
                      }`}
                    >
                      {tugas.selesai ? "Selesai" : "Tandai selesai"}
                    </button>
                  </form>
                </div>

                {/* UPDATE lengkap */}
                <details className="text-sm">
                  <summary className="cursor-pointer text-xs underline">
                    Ubah data
                  </summary>
                  <form action={updateTugas} className="mt-3 space-y-2">
                    <input type="hidden" name="id" value={tugas.id} />
                    <input
                      name="judul"
                      required
                      defaultValue={tugas.judul}
                      className="w-full border border-stone-300 px-3 py-2"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        name="matkul"
                        defaultValue={tugas.matkul}
                        className="border border-stone-300 px-3 py-2"
                      />
                      <input
                        name="tenggat"
                        type="date"
                        required
                        defaultValue={untukInput(tugas.tenggat)}
                        className="border border-stone-300 px-3 py-2"
                      />
                    </div>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        name="selesai"
                        defaultChecked={tugas.selesai}
                      />
                      Sudah selesai
                    </label>
                    <button
                      type="submit"
                      className="bg-stone-900 px-3 py-1.5 text-xs text-white"
                    >
                      Simpan perubahan
                    </button>
                  </form>
                </details>

                {/* DELETE */}
                <form action={deleteTugas}>
                  <input type="hidden" name="id" value={tugas.id} />
                  <button type="submit" className="text-xs text-red-700 underline">
                    Hapus tugas
                  </button>
                </form>
              </article>
            );
          })
        )}
      </section>
    </main>
  );
}
