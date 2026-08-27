export default function Loading() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#ffd6e7] border-t-[#ee6e9a]" />
        <p className="mt-3 font-display font-semibold text-[#ee6e9a]">Memuat...</p>
      </div>
    </div>
  );
}
