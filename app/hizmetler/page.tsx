import Link from "next/link";

export default function Hizmetler() {
  const services = [
    "Web ve Mobil Yazılım Geliştirme",
    "Bulut Altyapı ve DevOps",
    "Kurumsal Danışmanlık",
    "UI/UX Tasarım",
  ];

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-950 px-6 py-24 font-sans text-zinc-50">
      <main className="w-full max-w-2xl">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300">
          ← Ana sayfa
        </Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">Hizmetler</h1>
        <ul className="mt-8 flex flex-col gap-4">
          {services.map((service) => (
            <li
              key={service}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-lg"
            >
              {service}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
