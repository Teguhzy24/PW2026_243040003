'use client';

export default function ErrorReferensi({ error, reset }) {
  return (
    <div className="border border-red-700 bg-red-50 p-6 text-center">
      <h2 className="text-lg font-bold text-red-800">Gagal memuat data</h2>
      <p className="mt-1 text-sm text-red-700">{error.message}</p>
      <button
        onClick={() => reset()}
        className="mt-4 cursor-pointer bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800"
      >
        Coba muat ulang
      </button>
    </div>
  );
}