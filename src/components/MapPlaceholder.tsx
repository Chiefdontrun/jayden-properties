import { MapPin } from "lucide-react";

// The client hasn't confirmed an office address yet, so this stands in for
// a real map embed rather than guessing a location.
export default function MapPlaceholder() {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-hairline bg-surface/60 p-8 text-center">
      <MapPin className="text-accent" size={28} aria-hidden="true" />
      <p className="font-body text-sm text-muted">
        We haven&rsquo;t settled on an office address yet. This spot will hold a live map once we do.
      </p>
      <p className="font-body text-sm text-muted">
        In the meantime, we serve clients across Accra, from East Legon to Tema.
      </p>
    </div>
  );
}
