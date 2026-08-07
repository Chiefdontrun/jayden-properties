import Image from "next/image";
import type { Area } from "@/lib/areas";

export default function AreaCard({ area }: { area: Area }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-hairline">
      <div className="relative aspect-[3/4]">
        <Image
          src={area.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="font-display text-lg font-semibold text-text">{area.name}</h3>
        <p className="mt-1 font-body text-xs text-muted">{area.blurb}</p>
      </div>
    </article>
  );
}
