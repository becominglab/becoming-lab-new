import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

const scenes = {
  coast: "/images/home/coast.webp",
  forest: "/images/home/forest.webp",
  tokyo: "/images/home/tokyo.webp",
  journal: "/images/pages/journal.webp",
  tea: "/images/pages/tea.webp",
  talk: "/images/pages/talk.webp",
};

type PageHeroProps = {
  scene: keyof typeof scenes;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  parent?: { href: string; label: string };
};

export default function PageHero({ scene, label, title, children, parent }: PageHeroProps) {
  return (
    <header className="bc-masthead" data-scene={scene}>
      <Image src={scenes[scene]} alt="" fill unoptimized preload />
      <div className="bc-masthead-inner">
        <p className="bc-overline">{label}</p>
        <h1>{title}</h1>
        {children && <div className="bc-deck">{children}</div>}
        {parent && (
          <Link className="bc-return" href={parent.href}>
            <ArrowLeft size={16} aria-hidden /> {parent.label}
          </Link>
        )}
      </div>
    </header>
  );
}
