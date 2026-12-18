import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bc-footer">
      <div className="bc-footer-inner">
        <div className="bc-footer-top">
          <div>
            <Link href="/">
              <Image src="/images/logo.png" alt="becoming lab" width={192} height={44} className="brightness-0 invert" />
            </Link>
            <p>
              挑戦の途中を、生きる人へ。<br />
              For those living in the middle of their challenge.
            </p>
          </div>
          <nav aria-label="フッター">
            <Link href="/concept">私たちについて</Link>
            <Link href="/michi">活動一覧</Link>
            <Link href="/community">コミュニティ</Link>
            <Link href="/members">語った人たち</Link>
            <Link href="/guide">手引き</Link>
            <Link href="/service">サービス</Link>
            <Link href="/blog">読みもの</Link>
            <Link href="/contact">お問い合わせ</Link>
            <a href="https://note.com/becominglab" target="_blank" rel="noreferrer">note ↗</a>
          </nav>
        </div>
        <div className="bc-footer-bottom">
          <small>© 2026 becoming lab</small>
          <Link href="/privacy">プライバシーポリシー</Link>
        </div>
      </div>
    </footer>
  );
}
