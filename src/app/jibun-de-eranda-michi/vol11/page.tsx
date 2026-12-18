import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { eventJsonLd, breadcrumbJsonLd } from "@/content/event-schema";
import { events } from "@/content/events";

const event = events.find((e) => e.vol === 11)!;
const title = `自分で選んだ道 vol.11 仲川よしのさん「${event.theme}」`;
const description = "2027年1月21日（木）19:30、神田錦町で開催。出版プロデューサー・執筆家の仲川よしのさんに、対話の中で受け取った想いを言葉に紡ぎ、ご本人や読者に届ける仕事について伺います。";
const flyer = event.flyer!;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: event.href },
  openGraph: {
    title, description, url: event.href,
    images: [{ url: flyer, width: 1054, height: 1492, alt: title }],
  },
};

function ApplyLink() {
  return (
    <a href={event.applyUrl} target="_blank" rel="noopener noreferrer"
      className="inline-block mt-9 px-10 py-4 bg-[#193348] text-white hover:bg-[#28516c] transition-colors">
      第11回に申し込む ↗
    </a>
  );
}

export default function Vol11Page() {
  return (
    <main className="min-h-screen bg-white text-stone-900">
      <JsonLd data={eventJsonLd(11)} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "自分で選んだ道", path: "/jibun-de-eranda-michi" },
        { name: "vol.11 仲川よしの", path: event.href! },
      ])} />
      <header className="px-6 pt-40 pb-20 text-center bg-gradient-to-b from-[#f7f4ef] to-white text-[#193348]">
        <p className="text-xs tracking-[0.2em] mb-8">「自分で選んだ道」 vol.11</p>
        <h1 className="text-[clamp(1.25rem,6.3vw,3rem)] font-light leading-relaxed tracking-tight mb-8">
          その人にしか伝えられない<br />
          <span className="font-normal">言葉を見つける</span>
        </h1>
        <p className="text-xl mb-2">仲川 よしのさん</p>
        <p className="text-sm mb-7">出版プロデューサー・執筆家</p>
        <p>2027年1月21日（木）{event.time}<br />{event.venue}</p>
        <ApplyLink />
      </header>

      <section className="px-6 py-20 bg-stone-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-light leading-relaxed mb-8">私だからこそ、伝えられることは？</h2>
          <div className="space-y-6 text-stone-700 leading-loose">
            <p>誰かと話しているうちに、相手がふと口にしたひと言を聞いて、「そう、それが言いたかった」と思ったことはありませんか。</p>
            <p>仲川よしのさんは、相手の言葉に耳を傾けながら、ご本人もまだ言葉にできていない想いを受け取ります。そうして紡いだ言葉を、あるときは目の前の人に、あるときは一冊の本にして読者に届けています。</p>
            <p>人の話を聴くとき、何を感じ取っているのでしょう。ご自身は、どんな経験を通して、誰かの想いを言葉にする仕事を選んだのでしょうか。</p>
            <p>2027年最初の「自分で選んだ道」では、よしのさんの歩みを伺います。</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs tracking-[0.25em] text-stone-500 mb-4">SPEAKER</p>
            <h2 className="text-2xl font-light mb-5">仲川 よしの</h2>
            <p className="text-sm mb-6">出版プロデューサー・執筆家／巫女の言霊チャネリング</p>
            <p className="text-stone-700 leading-loose">IT・人事の仕事に19年間携わった後、独立。これまでに450名以上の方が自分の価値観や使命を見つけ、自分らしく生きるための支援を行う。出版分野では25名の著者の出版プロデュース・執筆を手がける。</p>
          </div>
          <a href={flyer} className="block max-w-sm mx-auto">
            <Image src={flyer} alt="第11回 仲川よしのさんの案内チラシを原寸で見る" width={1054} height={1492}
              sizes="(max-width: 430px) 90vw, 384px" className="w-full h-auto border border-stone-200" />
          </a>
        </div>
      </section>

      <section className="px-6 py-20 bg-stone-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-light mb-8">開催概要</h2>
          <dl className="divide-y divide-stone-200 border-y border-stone-200">
            {([
              ["日時", <>2027年1月21日（木）<br />{event.time}（懇親会を含む）<br />{event.doorsOpen} 受付開始</>],
              ["会場", <>{event.venue}<br />{event.address}</>],
              ["参加費", event.fee],
            ] as const).map(([label, value]) => (
              <div key={label} className="grid grid-cols-[4rem_1fr] gap-3 py-5 leading-loose">
                <dt className="text-stone-600">{label}</dt><dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="text-center mt-10">
            <p>初めての方も、おひとりでの参加も歓迎です。</p>
            <ApplyLink />
            <p className="mt-10">
              <Link href="/jibun-de-eranda-michi" className="text-sm text-stone-600 hover:text-stone-900">← 「自分で選んだ道」一覧へ</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
