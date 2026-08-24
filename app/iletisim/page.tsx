import Link from "next/link";

export default function Iletisim() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-950 px-6 py-24 font-sans text-zinc-50">
      <main className="w-full max-w-2xl">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300">
          ← Ana sayfa
        </Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">İletişim</h1>
        <p className="mt-6 text-lg text-zinc-400">
          Bizimle iletişime geçin:
        </p>
        <div className="mt-6 flex flex-col gap-2 text-lg">
          <a href="mailto:info@nftgroup.example" className="hover:underline">
            info@nftgroup.example
          </a>
          <span className="text-zinc-400">İstanbul, Türkiye</span>
        </div>
      </main>
    </div>
  );
}
