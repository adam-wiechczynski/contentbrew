export default function StrategiaPanel({ strategia }: { strategia: string }) {
  return (
    <section className="mb-12 flex gap-5 rounded-2xl border border-[#e5501d]/25 bg-orange-50 p-8">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5501d]/10 text-[#e5501d]">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z" />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="heading-tight text-lg">
          Podsumowanie dla marketera
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Kluczowe cechy produktu, wyróżniki i polecany kąt komunikacji dla
          grupy docelowej.
        </p>
        <p className="post-content mt-5 text-gray-700">{strategia}</p>
      </div>
    </section>
  );
}
