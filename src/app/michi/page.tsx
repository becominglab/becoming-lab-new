import PageHero from "@/components/PageHero";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/content/event-schema";
import { upcoming, jpDate } from "@/content/michi";

export const metadata = {
  title: "道 ｜ 東京・神田のコミュニティ活動",
  description:
    "東京・神田を拠点とするコミュニティ becoming lab の活動一覧。月1回のトークイベント「自分で選んだ道」、皇居ランと勉強会。申込フォームはありません。一言のご連絡で参加できます。",
  alternates: { canonical: "https://becominglab.life/michi" },
  openGraph: {
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "becoming lab" }],
    title: "道 ｜ becoming lab",
    description: "会う、整う、更新する。東京・神田で続いているコミュニティ活動です。",
    url: "https://becominglab.life/michi",
    type: "website",
  },
};

export default function MichiPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "道", path: "/michi" }])} />
      <PageHero
        scene="tokyo"
        label="Activities"
        title="活動一覧"
      >
        <p>自分で選んだ道は、<span className="inline-block">一人で歩くものだと</span><span className="inline-block">思っていました。</span><br className="bc-break" />でも、<span className="inline-block">同じ道を歩いている人が、います。</span></p>
      </PageHero>

      {upcoming.length > 0 && (
        <section className="pb-16">
          <div className="max-w-2xl mx-auto px-8">
            <div className="rounded-2xl border border-[#1B6B7A]/20 p-6 md:p-8" style={{ backgroundColor: "rgba(27,107,122,0.03)" }}>
              <p className="text-[10px] tracking-[0.25em] uppercase mb-5" style={{ color: "#1B6B7A" }}>次に会える日</p>
              <div className="space-y-6">
                {upcoming.map((e) => (
                  <div key={e.slug}>
                    <p className="text-sm text-gray-500 mb-1">
                      {e.date ? jpDate(e.date) : "日程調整中"}
                    </p>
                    <h2 className="font-bold text-gray-900 mb-1">{e.title}</h2>
                    <p className="text-sm text-gray-600 mb-2">{e.summary}</p>
                    <Link href={`/michi/${e.slug}`} className="text-sm hover:opacity-70 transition-opacity" style={{ color: "#1B6B7A" }}>
                      詳しく見る →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="bc-wrap bc-activities">
        <h2>聴く。会う。<span>becoming lab の、いくつかの道です。</span></h2>
        <div className="bc-pair">
          <article>
            <Link href="/jibun-de-eranda-michi">
              <Image src="/images/pages/talk.webp" alt="" width={1600} height={680} unoptimized />
              <p className="bc-overline">01　Talk Event</p>
              <h3>自分で選んだ道</h3>
            </Link>
            <p>月に一度、一人のスピーカーが人生の途中を語ります。成功談ではなく、未完成のままの物語を。ここから、すべての道が始まりました。</p>
            <div className="flex flex-wrap gap-6">
              <Link href="/jibun-de-eranda-michi" className="bc-inline-link">詳しく見る →</Link>
              <Link href="/jibun-de-eranda-michi/archive" className="bc-inline-link">過去の物語を読む →</Link>
            </div>
          </article>
          <article>
            <Link href="/michi/au">
              <Image src="/images/home/tokyo.webp" alt="" width={1600} height={900} unoptimized />
              <p className="bc-overline">02　Running &amp; Walking</p>
              <h3>その道で、会う</h3>
            </Link>
            <p>毎月一度、皇居に集まります。走っても、歩いても、懇親会だけでも。</p>
            <Link href="/michi/au" className="bc-inline-link">詳しく見る →</Link>
          </article>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-2xl mx-auto px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">参加のしかた</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>申込フォームは、ありません。「行きたい」と、一言ご連絡ください。それだけで十分です。</p>
            <p>集合場所や詳細は、個別にお伝えします。初めての方には、こちらから一緒に行きます。</p>
            <p className="text-gray-500">予定が変わったら、当日でも構いません。来られなくなったことを、気に病まないでください。</p>
          </div>
          <div className="mt-8 pt-6 border-t border-stone-200">
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              フォームから、ひとこと「行きます」とお送りください。それだけで十分です。
            </p>
            <Link href="/contact" className="text-sm hover:opacity-70 transition-opacity" style={{ color: "#1B6B7A" }}>
              ▶ 連絡する
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="max-w-2xl mx-auto px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">会のあとに</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed mb-6">
            <p>会が終わったあと、その日のことを note に書いています。</p>
            <p className="text-gray-500">来られなかった方も、次を想像する手がかりになれば。</p>
          </div>
          <Link href="/blog" className="text-sm hover:opacity-70 transition-opacity" style={{ color: "#1B6B7A" }}>
            読みものを見る →
          </Link>
        </div>
      </section>
    </>
  );
}
