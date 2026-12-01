export default function TentangPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Tentang NEXORA</h1>
      <p className="text-stone-700">
        NEXORA adalah toko gadget yang menjual smartphone, laptop, perangkat audio,
        dan aksesori. Semua produk bergaransi dan bisa dicek ketersediaannya lewat
        katalog di situs ini.
      </p>
      <p className="text-stone-700">
        Situs ini dibuat sebagai tugas Praktikum Web Pertemuan 3 untuk mempelajari
        Next.js, mulai dari App Router, layout, dynamic route, sampai pemisahan
        Server Component dan Client Component.
      </p>

      <div className="border border-stone-300 bg-white p-4">
        <h2 className="font-semibold">Jam layanan</h2>
        <ul className="mt-2 space-y-1 text-sm text-stone-700">
          <li>Senin - Jumat: 09.00 - 18.00 WIB</li>
          <li>Sabtu: 09.00 - 15.00 WIB</li>
          <li>Minggu dan hari libur: tutup</li>
        </ul>
      </div>
    </div>
  );
}