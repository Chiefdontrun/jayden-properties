import { stats } from "@/lib/stats";

export default function TrustBand() {
  return (
    <div className="grid grid-cols-2 gap-8 rounded-2xl border border-hairline bg-surface px-6 py-10 sm:grid-cols-4 sm:px-10">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="font-display text-3xl font-semibold text-accent sm:text-4xl">
            {stat.value}
          </p>
          <p className="mt-1 font-body text-xs uppercase tracking-wide text-muted sm:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
