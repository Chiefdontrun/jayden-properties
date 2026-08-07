import Image from "next/image";
import Link from "next/link";

export default function Logo({
  compact = false,
  taglineResponsive = false,
}: {
  compact?: boolean;
  taglineResponsive?: boolean;
}) {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-sm">
      <Image
        src="/logo-icon.png"
        alt=""
        width={44}
        height={28}
        priority
        className="h-auto w-10 shrink-0 sm:w-11"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">
          <span className="text-text">JAYDEN</span>{" "}
          <span className="text-accent">PROPERTIES</span>
        </span>
        {!compact && (
          <span
            className={`mt-1 font-data text-[10px] uppercase tracking-[0.18em] text-muted ${
              taglineResponsive ? "hidden min-[480px]:block" : ""
            }`}
          >
            Building Trust &middot; Opening Doors
          </span>
        )}
      </span>
    </Link>
  );
}
