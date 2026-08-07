import Image from "next/image";
import { BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/nav";
import type { Listing } from "@/lib/listings";

export default function FeaturedListing({ listing }: { listing: Listing }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-hairline bg-surface lg:grid-cols-2">
      <div className="relative aspect-[4/3] lg:aspect-auto">
        <Image
          src={listing.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
        />
        <span className="absolute left-4 top-4 rounded-full bg-bg/80 px-3 py-1 font-data text-[10px] uppercase tracking-widest text-accent">
          Featured Listing
        </span>
      </div>

      <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
        <p className="font-data text-xs uppercase tracking-[0.3em] text-accent">
          {listing.badge}
        </p>
        <h3 className="font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          {listing.title}
        </h3>
        <p className="flex items-center gap-1.5 font-body text-sm text-muted">
          <MapPin size={16} className="shrink-0 text-accent" />
          {listing.location}
        </p>
        <p className="font-data text-lg font-medium text-text">{listing.price}</p>

        <div className="flex items-center gap-6 border-t border-hairline pt-4 font-body text-sm text-muted">
          {listing.beds !== undefined && (
            <span className="flex items-center gap-2">
              <BedDouble size={18} />
              {listing.beds} Beds
            </span>
          )}
          {listing.baths !== undefined && (
            <span className="flex items-center gap-2">
              <Bath size={18} />
              {listing.baths} Baths
            </span>
          )}
          {listing.sizeSqm !== undefined && (
            <span className="flex items-center gap-2">
              <Ruler size={18} />
              {listing.sizeSqm} m&sup2;
            </span>
          )}
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-fit items-center justify-center rounded-full bg-accent px-6 py-3 font-body text-sm font-semibold text-bg transition-colors hover:bg-accent-hover"
        >
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
