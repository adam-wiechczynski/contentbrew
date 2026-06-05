import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-gray-900 transition-colors hover:text-[#e5501d] sm:text-2xl"
        >
          Content<span className="text-[#e5501d]">Brew</span>
        </Link>
        <nav>
          <Link
            href="/o-autorach"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-[#e5501d]"
          >
            O autorach
          </Link>
        </nav>
      </div>
    </header>
  );
}
