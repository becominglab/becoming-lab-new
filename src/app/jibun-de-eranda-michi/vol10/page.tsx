import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { eventJsonLd, breadcrumbJsonLd } from "@/content/event-schema";

const title = "開催報告 vol.10 山川胡桃さん「人と人を繋ぎ、人に与える生き方」";
const description = "2026年12月17日、神田錦町で開催した「自分で選んだ道」第10回。山川胡桃さんが語ったラジオ、アイドル、営業代行の経験と、懇親会で伺った参加者の皆さんの感想をご紹介します。";
const path = "/jibun-de-eranda-michi/vol10";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title, description, url: path,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "becoming lab" }],
  },
};

export default function Vol10Page() {
  return (
    <main className="min-h-screen bg-white text-stone-900">
      <JsonLd data={eventJsonLd(10)} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "自分で選んだ道", path: "/jibun-de-eranda-michi" },
        { name: "vol.10 山川胡桃", path },
      ])} />

      <header className="px-6 pt-40 pb-20 text-center bg-gradient-to-b from-stone-100/60 to-white">
        <p className="text-xs tracking-widest text-stone-600 mb-8">「自分で選んだ道」 vol.10　開催報告</p>
        <h1 className="text-3xl md:text-5xl font-light leading-snug mb-8 tracking-tight">
          人と人を繋ぎ、<br />
          <span className="font-normal">人に与える生き方</span>
        </h1>
        <p className="text-xl">山川 胡桃さん</p>
        <p className="mt-3 text-sm text-stone-600">2026年12月17日（木）<br />神田SDGsコネクション 3階</p>
      </header>

      <section className="px-6 py-20 bg-stone-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-light mb-8">ラジオ、アイドル、そして営業代行</h2>
          <div className="space-y-6 text-stone-700 leading-loose">
            <p>3月から月に一度、神田錦町で開いてきた「自分で選んだ道」。第10回はSPEAR HEADS株式会社の代表取締役、山川胡桃さんをお迎えしました。</p>
            <p>ラジオが大好きで、自分で番組をつくり、配信を始めた胡桃さん。念願かなって、レインボータウンFMで月に一度、パーソナリティを務めました。</p>
            <p>アイドルとして活動していた頃には、ステージ写真を使ってSNSで大喜利をしていたそうです。当日は、その写真や歌って踊る映像も見せてくださいました。</p>
            <p>同じ時期に取り組んでいた営業代行の仕事では、約50人の中で電話営業の成績トップに。胡桃さんは、営業を、土を整え、種をまき、水をやり、時間をかけて作物を育てる農業にたとえました。</p>
            <p>この日のテーマは「人と人を繋ぎ、人に与える生き方」。お話の結びに、ご自身もたくさんの人に助けられてきたから、少しずつ、少しずつ、丁寧に返していきたいと話してくださいました。</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-light mb-8">懇親会で伺った、皆さんの声</h2>
          <div className="space-y-6 text-stone-700 leading-loose">
            <p>質疑応答と記念撮影のあとは、懇親会へ。幅広い年代の方々が集まり、これまでのキャリアもさまざまな皆さんが、今度はお互いの話に耳を傾けました。</p>
            <p>胡桃さんの人柄をより深く知ることができて、ますます好きになった。そんな感想をいただきました。</p>
            <p>ご自身の生き方を振り返るきっかけになったという方も、若い方たちの可能性を感じて、これからもっと応援したいと話してくださった方もいらっしゃいました。</p>
            <p>胡桃さん、そしてこの一年、神田に足を運んでくださった皆さま、本当にありがとうございました。</p>
          </div>
          <Link className="block mt-10 text-[#1B6B7A] underline underline-offset-4" href="/blog/n20261217kurumi">
            読みもの「ひとりの話を聴きに来て、隣の人の話も聴きたくなる。」へ
          </Link>
        </div>
      </section>

      <section className="px-6 py-20 text-center bg-stone-900 text-white">
        <p className="text-sm text-stone-300 mb-6">次回 vol.11　2027年1月21日（木）</p>
        <h2 className="text-2xl font-light leading-relaxed">その人にしか伝えられない<br />言葉を見つける</h2>
        <p className="mt-4">仲川よしのさん</p>
        <Link href="/jibun-de-eranda-michi/vol11" className="inline-block mt-10 px-8 py-4 bg-white text-stone-900 hover:bg-stone-100">
          第11回の詳細・お申し込み
        </Link>
        <p className="mt-10">
          <Link href="/jibun-de-eranda-michi" className="text-sm text-stone-300 hover:text-white">← 「自分で選んだ道」一覧へ</Link>
        </p>
      </section>
    </main>
  );
}
