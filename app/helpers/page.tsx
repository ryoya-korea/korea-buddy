import Link from "next/link";

export default function HelpersPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-[#1b3d88]"
          >
            Korea Buddy
          </Link>
        </div>
      </header>

      <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-32 text-center sm:px-10">
        <span className="text-5xl">🛠️</span>
        <h1 className="mt-6 text-2xl font-bold text-[#1b3d88]">
          ヘルパー募集は準備中です
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          現在、ヘルパーの受付準備を進めています。
          <br />
          募集開始の際はSNSでお知らせします。
        </p>
        <Link
          href="/"
          className="mt-8 rounded-xl bg-[#1b3d88] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#15316d]"
        >
          トップに戻る
        </Link>
      </div>
    </main>
  );
}