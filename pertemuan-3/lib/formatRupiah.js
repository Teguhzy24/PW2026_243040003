// Mengubah angka menjadi format rupiah, contoh: 2500000 -> "Rp 2.500.000"
export default function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}