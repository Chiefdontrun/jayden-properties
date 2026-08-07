import Image from "next/image";
import { BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import type { Listing } from "@/lib/listings";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-hairline bg-surface transition-colors hover:border-accent/50">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-bg/80 px-3 py-1 font-data text-[10px] uppercase tracking-widest text-accent">
          {listing.badge}
        </span>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <h3 className="font-display text-base font-semibold text-text">{listing.title}</h3>

        <p className="flex items-center gap-1 font-body text-sm text-muted">
          <MapPin size={14} className="shrink-0 text-accent" />
          {listing.location}
        </p>

        <p className="font-data text-sm font-medium text-text">{listing.price}</p>

        <div className="mt-1 flex items-center gap-4 border-t border-hairline pt-3 font-body text-xs text-muted">
          {listing.beds !== undefined && (
            <span className="flex items-center gap-1.5">
              <BedDouble size={15} />
              {listing.beds}
            </span>
          )}
          {listing.baths !== undefined && (
            <span className="flex items-center gap-1.5">
              <Bath size={15} />
              {listing.baths}
            </span>
          )}
          {listing.sizeSqm !== undefined && (
            <span className="flex items-center gap-1.5">
              <Ruler size={15} />
              {listing.sizeSqm} m&sup2;
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
