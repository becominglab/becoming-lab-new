import PageHero from "@/components/PageHero";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { guides, guideDate, guideListJsonLd } from "@/content/guides";
import { breadcrumbJsonLd } from "@/content/event-schema";

export const metadata = {
  title: "手引き ｜ 人生を選び直すための実践記事",
  description:
    "becoming lab の手引き。40代・50代で人生を選び直す手順、一人で参加できるコミュニティの選び方、トライアスロンの始め方、半生の棚卸しのやり方を、主宰者の実体験から書いています。",
  alternates: { canonical: "https://becominglab.life/guide" },
};

export default function GuideIndexPage() {
  return (
    <>
      <JsonLd data={guideListJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "手引き", path: "/guide" }])} />
      <PageHero
        scene="forest"
        label="Guide"
        title="手引き"
      >
        <p>手引きは、becoming lab の主宰者が、<br />自分で試してきたことを<wbr />手順としてまとめた記事です。</p>
      </PageHero>

      <section className="pb-24">
        <p className="bc-wrap bc-guide-note">考えている途中のことは<Link href="/blog" className="bc-inline-link">読みもの</Link>に、やり方はここに置いています。</p>
        <div className="bc-wrap bc-posts">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guide/${g.slug}`} className="bc-post">
              <p className="bc-post-date">{guideDate(g.published)}</p>
              <h2 className="bc-post-title">
                {g.title}
              </h2>
              <p className="bc-post-excerpt">{g.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
