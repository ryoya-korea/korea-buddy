import Link from "next/link";

const benefits = [
  {
    icon: "💰",
    title: "副収入を得られる",
    description:
      "自分のスキルや経験を活かしてサポートしながら、謝礼を受け取れます。空いた時間を有効活用できます。",
  },
  {
    icon: "🤝",
    title: "在韓日本人コミュニティに参加",
    description:
      "先輩留学生・在住日本人のコミュニティで交流の輪が広がります。韓国での人脈づくりにも。",
  },
  {
    icon: "🌏",
    title: "誰かの役に立てる",
    description:
      "自分が留学当初に苦労したことを、後輩の力になって解消できます。感謝される経験が積めます。",
  },
];

const faqs = [
  {
    q: "どんな人がヘルパーになれますか？",
    a: "韓国在住の日本人・先輩留学生であれば誰でも応募できます。フォーム送信後に簡単な審査（在韓確認）があります。",
  },
  {
    q: "謝礼はどのくらいですか？",
    a: "サポート内容や時間によって異なります。詳細は審査通過後にご案内します。",
  },
  {
    q: "どのくらいの時間が必要ですか？",
    a: "自分のスケジュールに合わせて対応できる依頼を選べます。週1〜2時間から気軽に始められます。",
  },
  {
    q: "どんなサポートをするのですか？",
    a: "行政手続きの同行、銀行・スマホ契約のサポート、現地案内など。得意な分野だけ対応するのでもOKです。",
  },
];

const joinSteps = [
  {
    step: "01",
    title: "フォームで応募",
    desc: "Googleフォームに必要事項を入力して送信します。",
  },
  {
    step: "02",
    title: "簡単な審査",
    desc: "在韓確認と簡単なヒアリングをスタッフが行います。",
  },
  {
    step: "03",
    title: "サポート開始",
    desc: "依頼が来たら対応できるものに手を挙げるだけ。",
  },
];

export default function HelpersPage() {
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
          <Link
            href="/request"
            className="text-sm text-slate-600 transition hover:text-[#1b3d88]"
          >
            依頼する
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-16 pt-16 text-center sm:px-10 sm:pt-20">
        <span className="mb-4 inline-block rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-[#1b3d88]">
          在韓日本人・先輩留学生募集中
        </span>
        <h1 className="text-3xl font-bold leading-tight text-[#1b3d88] sm:text-4xl">
          ヘルパーとして参加しませんか？
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
          あなたの韓国経験を活かして、困っている日本人旅行者・留学生をサポートしましょう。
          フォームから簡単に応募できます。
        </p>
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSeVdbcz_cyX1qgbirR2mWMvIxximx5DQjsTr-FPUo5u7quorQ/viewform"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 rounded-xl bg-[#1b3d88] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#15316d]"
        >
          📋 ヘルパーに応募する
        </a>
      </section>

      {/* Benefits */}
      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <h2 className="text-center text-xl font-semibold text-[#1b3d88] sm:text-2xl">
            ヘルパーになるメリット
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center"
              >
                <span className="text-4xl">{b.icon}</span>
                <h3 className="mt-4 font-semibold text-[#1b3d88]">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to join */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10">
        <h2 className="text-xl font-semibold text-[#1b3d88] sm:text-2xl">
          参加の流れ
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {joinSteps.map((s) => (
            <div key={s.step} className="flex flex-col items-start gap-2">
              <span className="text-5xl font-bold text-blue-100">{s.step}</span>
              <h3 className="font-semibold text-[#1b3d88]">{s.title}</h3>
              <p className="text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSeVdbcz_cyX1qgbirR2mWMvIxximx5DQjsTr-FPUo5u7quorQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl bg-[#1b3d88] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#15316d]"
          >
            📋 今すぐ応募する →
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-3xl px-6 sm:px-10">
          <h2 className="text-xl font-semibold text-[#1b3d88] sm:text-2xl">
            よくある質問
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <p className="font-semibold text-slate-800">Q. {faq.q}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A. {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#1b3d88] py-16">
        <div className="mx-auto w-full max-w-6xl px-6 text-center sm:px-10">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            まずはフォームで応募してみてください
          </h2>
          <p className="mt-3 text-sm text-blue-200">
            審査後に詳細をご説明します。もちろん応募だけで義務はありません。
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSeVdbcz_cyX1qgbirR2mWMvIxximx5DQjsTr-FPUo5u7quorQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-xl bg-white px-8 py-3 text-sm font-semibold text-[#1b3d88] transition hover:bg-blue-50"
          >
            📋 ヘルパーに応募する
          </a>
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