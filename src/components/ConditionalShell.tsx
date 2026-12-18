"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

const STANDALONE_PREFIXES = ["/s/", "/mm", "/body", "/sns", "/sales-navigator"];

export default function ConditionalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStandalone = STANDALONE_PREFIXES.some((p) => pathname.startsWith(p));

  if (isStandalone) {
    return <main>{children}</main>;
  }

  const account = pathname.startsWith("/mypage");
  const pageClass = pathname === "/" ? undefined : account ? "bc-account" : "bc-page";

  return (
    <>
      <Header pathname={pathname} />
      <main className={pageClass}>{children}</main>
      <Footer />
    </>
  );
}
