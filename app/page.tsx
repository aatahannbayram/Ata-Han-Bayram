import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-zinc-950 via-zinc-900 to-black px-6 text-center font-sans text-zinc-50">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8">
        <span className="rounded-full border border-white/15 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
          Kurumsal
        </span>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
          NFT Group
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-400">
          Dijital dönüşüm, yazılım ve danışmanlık çözümleri. Kurumsal web
          sitemiz Next.js ile geliştirilmektedir.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/hizmetler"
            className="flex h-12 items-center justify-center rounded-full bg-zinc-50 px-6 font-medium text-black transition-colors hover:bg-zinc-300"
          >
            Hizmetler
          </Link>
          <Link
            href="/iletisim"
            className="flex h-12 items-center justify-center rounded-full border border-white/20 px-6 font-medium transition-colors hover:bg-white/10"
          >
            İletişim
          </Link>
        </div>
      </main>
      <footer className="mt-16 text-sm text-zinc-600">
        © {new Date().getFullYear()} NFT Group
      </footer>
    </div>
  );
}
