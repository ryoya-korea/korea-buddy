import Link from "next/link";

export default function RequestPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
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

      <div className="mx-auto w-full max-w-lg px-6 py-16 text-center sm:px-10">
        {/* Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
          🙋
        </div>

        {/* Title */}
        <h1 className="mt-6 text-2xl font-bold text-[#1b3d88]">
          サポートを依頼する
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          困っていることをフォームに入力してください。
          <br />
          スタッフが内容を確認し、最適なヘルパーをご紹介します。
        </p>

        {/* Google Form Button */}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdpW59h7-_dqSxI_0UlB_-VmVfLzpzczP7dI8uhpCF2RLLrig/viewform"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block w-full rounded-xl bg-[#1b3d88] px-6 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#15316d]"
        >
          📋 Googleフォームで依頼する
        </a>

        {/* Note */}
        <p className="mt-4 text-xs leading-6 text-slate-500">
          ※フォームの送信後、できる限り早く見積もりをご共有いただいた連絡先にお送りいたします。
        </p>

        <p className="mt-3 text-xs text-slate-500">
          💬 LINE・📷 Instagramからも気軽にご相談いただけます
        </p>

        <Link
          href="/"
          className="mt-8 inline-block text-xs text-slate-400 underline hover:text-slate-600"
        >
          トップに戻る
        </Link>
      </div>
    </main>
  );
}