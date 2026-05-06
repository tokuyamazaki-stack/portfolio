import Image from "next/image";

import CopyEmail from "./components/CopyEmail";
import FadeUp from "./components/FadeUp";
import Section from "./components/Section";
import StoryBlock from "./components/StoryBlock";

const navLinks = [
  { href: "#story", label: "Story" },
  { href: "#values", label: "Values" },
  { href: "#now", label: "Now" },
  { href: "#contact", label: "Contact" },
];

type StoryItem = {
  title: string;
  lines: readonly string[];
  images?: readonly { src: string; alt: string }[];
};

const story: StoryItem[] = [
  {
    title: "暗黒期（サッカー）",
    lines: [
      "小2からサッカーに本気。地元では有名で、活躍した。",
      "中2から怪我、身長が伸びない等で自信をなくす。暗黒期は高1まで続いた。",
      "高1秋、連帯責任で罵声を浴びせられた。サッカーを諦め、退部。",
      "受験は続かず、バイクに没頭。高2夏は家に帰らない生活もあった。",
      "高2冬、免許を取り、バイクを購入。逃げるように没頭した。",
    ],
    images: [
      { src: "/soccer.jpg", alt: "サッカー時代" },
      { src: "/bike.jpg", alt: "バイクに没頭した時期" },
    ],
  },
  {
    title: "成功体験（ENEOS）",
    lines: [
      "高3夏、ENEOSの店頭販売員。",
      "認められる環境で営業を知り、東京都一位など成果。",
      "成長が幸せだった。",
    ],
    images: [{ src: "/eneos.jpg", alt: "ENEOS店頭販売員時代" }],
  },
  {
    title: "起業モード（インターン〜プロダクト）",
    lines: [
      "大学2冬、給料が上がっていないことに気づき焦った。2年半のENEOSを辞めた。",
      "不動産投資会社の飛び込み営業インターン。仕事内容は合わなかったが、違う世界の友達・同僚に出会い、可能性を感じた。",
      "成長環境を求め、株式会社R&Dで営業インターン（映像コンテンツ／受託開発）。教わり、日々成長した。起業したい気持ちが加速した。",
      "インターンメンバーからClaude Codeを知り、非エンジニアでも作れると感じた。",
    ],
  },
];

const values = [
  "挫折、後悔、苦悩は人生のスパイス。",
  "スポンジのごとく吸収する。",
  "スピード感を大事に、周りを頼れ。",
];

const now = [
  "Claude Codeをきっかけに、テレアポ効率化アプリを作った。",
  "社長にプレゼン、即却下。",
  "だが、周りのインターンに火がつき、チームとして動き出した。",
  "目標：年商1000万円。",
  "結果で証明する。",
];

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-12 sm:mb-16">
      {label}
    </p>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20 py-5 flex items-center justify-between">
          <span className="text-sm font-medium tracking-wide">山崎 徳</span>
          <div className="hidden sm:flex gap-5 lg:gap-8 text-xs tracking-[0.3em] uppercase text-zinc-500">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <Section id="hero">
        <div className="min-h-[85vh] flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-8 sm:space-y-12">
              <FadeUp delay={0}>
                <div className="space-y-1.5 text-sm sm:text-base text-zinc-500 font-light">
                  <p>山崎徳（やまざきとく）。</p>
                  <p>2005/07/29生まれ。</p>
                  <p>東京都足立区出身。</p>
                </div>
              </FadeUp>
              <FadeUp delay={150}>
                <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-[0.95]">
                  Fラン大学生の逆襲。
                </h1>
              </FadeUp>
              <FadeUp delay={350}>
                <p className="text-lg sm:text-xl lg:text-2xl text-zinc-300 leading-relaxed font-light max-w-[40ch]">
                  こんなおれでも、結果を出せると証明する。
                </p>
              </FadeUp>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <FadeUp delay={100}>
                <div className="relative w-[260px] sm:w-[320px] lg:w-full aspect-[4/5] mx-auto lg:mx-0 overflow-hidden bg-zinc-900 group">
                  <Image
                    src="/profile.jpg"
                    alt="山崎 徳"
                    fill
                    sizes="(min-width: 1024px) 40vw, 320px"
                    className="object-cover grayscale-[40%] contrast-[1.05] transition-[filter] duration-500 ease-out group-hover:grayscale-0"
                    priority
                  />
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </Section>

      <Section id="story">
        <SectionLabel label="Story" />
        <div className="space-y-20 sm:space-y-28">
          {story.map((block) => (
            <FadeUp key={block.title}>
              <StoryBlock
                title={block.title}
                lines={block.lines}
                images={block.images}
              />
            </FadeUp>
          ))}
        </div>
      </Section>

      <Section id="values">
        <SectionLabel label="Values" />
        <FadeUp>
          <div className="space-y-10 sm:space-y-14">
            {values.map((v, i) => (
              <div key={v} className="grid grid-cols-12 gap-4 sm:gap-8">
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs sm:text-sm text-zinc-600 tracking-widest pt-2 sm:pt-3">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
                <div className="col-span-10 sm:col-span-11">
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
                    {v}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      <Section id="now">
        <SectionLabel label="Now" />
        <FadeUp>
          <div className="space-y-5 text-xl sm:text-2xl lg:text-3xl text-zinc-200 leading-relaxed font-light max-w-[42ch]">
            {now.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </FadeUp>
      </Section>

      <Section id="contact">
        <SectionLabel label="Contact" />
        <FadeUp>
          <div className="space-y-10 sm:space-y-12 max-w-2xl">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
              連絡はメールで受ける。
            </p>
            <CopyEmail />
          </div>
        </FadeUp>
      </Section>

      <footer className="border-t border-white/[0.06] py-12 px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto w-full">
        <p className="text-sm text-zinc-500 font-light">
          © 2026 Toku Yamazaki.
        </p>
      </footer>
    </main>
  );
}
