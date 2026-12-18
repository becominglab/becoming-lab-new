"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

const STANDALONE_PREFIXES = ["/s/", "/mm", "/body", "/sns"];

export default function ConditionalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStandalone = STANDALONE_PREFIXES.some((p) => pathname.startsWith(p));

  if (isStandalone) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Header home={pathname === "/"} />
      <main className={pathname === "/" ? undefined : "pt-16"}>{children}</main>
      <Footer />
    </>
  );
}
