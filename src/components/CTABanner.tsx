import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/nav";

export default function CTABanner() {
  return (
    <div className="rounded-2xl border border-hairline bg-surface px-6 py-12 text-center sm:px-10 sm:py-16">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
        Looking to Buy, Rent, or List a Property?
      </h2>
      <p className="mx-auto mt-3 max-w-xl font-body text-sm text-muted sm:text-base">
        Tell us what you need and we&rsquo;ll take it from there, whether that&rsquo;s a quick WhatsApp chat or a full conversation with the team.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 font-body text-sm font-semibold text-bg transition-colors hover:bg-accent-hover"
        >
          Talk to Jayden
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-hairline px-6 py-3 font-body text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
