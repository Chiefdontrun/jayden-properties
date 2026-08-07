import { CheckCircle2 } from "lucide-react";

export default function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-xl border border-hairline bg-surface p-4">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent" />
          <span className="font-body text-sm text-text">{item}</span>
        </li>
      ))}
    </ul>
  );
}
