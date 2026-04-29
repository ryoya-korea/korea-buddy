import Link from "next/link";

const serviceCards = [
  {
    icon: "🏛️",
    title: "行政手続き（ARC等）",
    description:
      "外国人登録証の申請や在留関連の書類準備など、複雑な行政手続きを先輩留学生が丁寧にサポートします。",
  },
  {
    icon: "🏦",
    title: "生活支援（銀行・スマホ契約）",
    description:
      "銀行口座開設や携帯契約、生活インフラの準備を現地事情に詳しい先輩と一緒にスムーズに進められます。",
  },
  {
    icon: "🗺️",
    title: "現地案内（カフェ・観光）",
    description:
      "安心して韓国生活を始められるよう、人気エリアの案内やおすすめスポットの紹介で不安を解消します。",
  },
  {
    icon: "🆘",
    title: "現地での困りごと解決",
    description:
      "急なトラブルや予期せぬ困りごとにも、現地にいる先輩がスピーディに対応します。",
  },
];

const steps = [
  {
    step: "01",
    title: "フォームで依頼",
    description: "困っていることをフォームに入力して送信するだけ。",
  },
  {
    step: "02",
    title: "スタッフがマッチング",
    description: "Korea Buddyのスタッフが最適なヘルパーを選んでご連絡します。",
  },
  {
    step: "03",
    title: "サポート開始",
    description: "ヘルパーから直接連絡が届き、サポートがスタートします。",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-[#1b3d88]"
          >
            Korea Buddy
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              href="/helpers"
              className="hidden text-sm text-slate-600 transition hover:text-[#1b3d88] sm:block"
            >
              ヘルパーになる
            </Link>
            <Link
              href="/request"
              className="rounded-lg bg-[#1b3d88] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#15316d]"
            >
              依頼する
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-20 pt-16 text-center sm:px-10 sm:pt-24">
        <span className="mb-4 inline-block rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-[#1b3d88]">
          韓国在住の先輩が直接サポート
        </span>
        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-[#1b3d88] sm:text-5xl">
          韓国での困りごと、
          <br className="hidden sm:block" />
          現地の先輩が解決します
        </h1>
        <p className="mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
          韓国旅行者・新入留学生と、現地の先輩留学生をつなぐマッチングサービス。
          <br className="hidden sm:block" />
          はじめての韓国生活を、信頼できるサポートでより安心に。
        </p>
        <div className="mt-10 flex w-full max-w-xl flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/request"
            className="rounded-xl bg-[#1b3d88] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#15316d]"
          >
            助けてほしい（依頼する）
          </Link>
          <Link
            href="/helpers"
            className="rounded-xl border border-[#1b3d88] bg-white px-6 py-3 text-sm font-semibold text-[#1b3d88] transition hover:bg-blue-50"
          >
            助けたい（ヘルパー登録）
          </Link>
        </div>

        {/* Direct contact appeal */}
        <p className="mt-6 text-xs text-slate-500">
          💬 LINE・📷 Instagramを利用して気軽にご相談いただけます
        </p>
      </section>

      {/* How it works */}
      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <h2 className="text-center text-xl font-semibold text-[#1b3d88] sm:text-2xl">
            ご利用の流れ
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="flex flex-col items-center text-center">
                <span className="text-5xl font-bold text-blue-100">{s.step}</span>
                <h3 className="mt-2 text-base font-semibold text-[#1b3d88]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10">
        <h2 className="text-xl font-semibold text-[#1b3d88] sm:text-2xl">
          サービス内容
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <span className="text-2xl">{card.icon}</span>
              <h3 className="mt-3 text-base font-semibold text-[#1b3d88]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Safety */}
      <section className="bg-blue-50 py-12">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="rounded-2xl border border-blue-100 bg-white p-6 sm:p-8">
            <h3 className="text-base font-semibold text-[#1b3d88]">
              🔒 安心・安全の取り組み
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Korea Buddyのヘルパーはすべて審査済みの在韓日本人・先輩留学生です。
              マッチングはスタッフが仲介するため、見知らぬ人と直接やりとりする必要はありません。
              ご不安な点はお気軽にご相談ください。
            </p>
          </div>
        </div>
      </section>

      {/* Helper CTA */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10">
        <div className="rounded-2xl bg-[#1b3d88] p-8 text-center text-white sm:p-12">
          <h2 className="text-xl font-bold sm:text-2xl">
            韓国在住の方へ：ヘルパーとして参加しませんか？
          </h2>
          <p className="mt-3 text-sm leading-7 text-blue-100">
            あなたの経験を活かして困っている日本人をサポートしながら、副収入も得られます。
          </p>
          <Link
            href="/helpers"
            className="mt-6 inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#1b3d88] transition hover:bg-blue-50"
          >
            ヘルパー登録の詳細を見る
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto w-full max-w-6xl px-6 text-center text-xs text-slate-400 sm:px-10">
          © 2026 Korea Buddy. All rights reserved.
        </div>
      </footer>
    </main>
  );
}