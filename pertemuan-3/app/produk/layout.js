// Nested layout: hanya membungkus halaman di bawah /produk
export default function ProdukLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="border border-stone-400 bg-stone-100 px-4 py-3 text-sm">
        <p className="font-semibold">Info belanja</p>
        <p className="mt-1 text-stone-700">
          Semua produk bergaransi resmi. Gratis ongkir untuk pembelian di atas
          Rp 500.000.
        </p>
      </div>

      {children}
    </section>
  );
}