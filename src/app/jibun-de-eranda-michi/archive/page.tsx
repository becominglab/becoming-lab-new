import PageHero from "@/components/PageHero";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/content/event-schema";
import { formatDate, pastEvents } from "@/content/events";

export const metadata = {
  title: "これまでのスピーカー",
  description: "becoming lab「自分で選んだ道」に登壇した方々の物語。月に一度、一人のスピーカーが人生の途中を語ります。",
};

export default function ArchivePage() {
  const past = pastEvents();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "自分で選んだ道", path: "/jibun-de-eranda-michi" }, { name: "これまでのスピーカー", path: "/jibun-de-eranda-michi/archive" }])} />
      <PageHero
        scene="talk"
        label="Archive"
        title="これまでのスピーカー"
        parent={{ href: "/jibun-de-eranda-michi", label: "自分で選んだ道" }}
      >
        <p>この語りは、誰かの正解ではありません。<br />しかし、あなたの問いに重なる瞬間が、きっとあります。</p>
      </PageHero>

      <section className="pb-20">
        <div className="bc-wrap">
          <div className="bc-posts">
            {past.map((e) => (
              <Link
                key={e.vol}
                href={e.href ?? "/jibun-de-eranda-michi"}
                className="bc-post"
              >
                <p className="bc-post-date">
                  vol.{String(e.vol).padStart(2, "0")}　{formatDate(e.date)}
                </p>
                <h2 className="bc-post-title">{e.guest}</h2>
                <p className="bc-post-excerpt">{e.theme}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="max-w-2xl mx-auto px-8 space-y-4">
          <Link href="/jibun-de-eranda-michi" className="block text-sm hover:opacity-70 transition-opacity" style={{ color: "#1B6B7A" }}>
            ▶ 自分で選んだ道について
          </Link>
          <Link href="/michi" className="block text-sm hover:opacity-70 transition-opacity" style={{ color: "#1B6B7A" }}>
            ▶ ほかの道を見る
          </Link>
        </div>
      </section>
    </>
  );
}
