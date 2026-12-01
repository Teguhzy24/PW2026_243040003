export default function KontakPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Kontak</h1>
      <p className="text-stone-700">
        Ada pertanyaan soal produk atau garansi? Hubungi kami lewat kontak berikut.
      </p>

      <div className="border border-stone-300 bg-white p-4">
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-stone-500">Alamat</dt>
            <dd>Jl. Contoh Raya No. 12, Bandung, Jawa Barat</dd>
          </div>
          <div>
            <dt className="text-stone-500">WhatsApp</dt>
            <dd>0812-3456-7890</dd>
          </div>
          <div>
            <dt className="text-stone-500">Email</dt>
            <dd>halo@nexora.example</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}