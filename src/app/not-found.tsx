import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-pad grid min-h-[50vh] place-items-center text-center">
      <div className="kawaii-card rounded-[28px] p-10">
        <p className="font-display text-5xl font-semibold text-[#ee6e9a]">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-[#7a3d55]">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-[#c45c7a]">Alamat ini tidak tersedia. Silakan kembali ke beranda.</p>
        <Link href="/" className="kawaii-btn mt-5">
          Kembali
        </Link>
      </div>
    </div>
  );
}
