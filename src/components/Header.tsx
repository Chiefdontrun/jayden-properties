import Link from "next/link";
import Logo from "./Logo";
import StickyHeaderShell from "./StickyHeaderShell";
import MenuTriggers from "./MenuTriggers";
import { primaryNav } from "@/lib/nav";

// Server component: everything here (logo text, nav links) ships as plain
// HTML with no client JS. Only the scroll-driven background
// (StickyHeaderShell) and the drawer (MenuTriggers) are client islands.
//
// No WhatsApp button here (Pre-Stage 3 correction): the site-wide floating
// bubble covers that now, and the drawer keeps its own "Talk to Jayden"
// link since the drawer is only open briefly.
export default function Header() {
  return (
    <StickyHeaderShell>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Logo taglineResponsive />

        <nav className="hidden items-center gap-8 min-[900px]:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-2 font-body text-sm text-muted transition-colors hover:text-text"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <MenuTriggers />
      </div>
    </StickyHeaderShell>
  );
}
