import Link from "next/link";
import { Home, Key, Map, BedDouble, ClipboardCheck, HardHat, ArrowRight } from "lucide-react";
import type { Service } from "@/lib/services";

const icons = {
  home: Home,
  key: Key,
  map: Map,
  bed: BedDouble,
  clipboard: ClipboardCheck,
  "hard-hat": HardHat,
};

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];

  return (
    <Link
      href={service.href}
      className="group flex flex-col gap-4 rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-accent/50"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
        <Icon size={20} />
      </span>
      <h3 className="font-display text-lg font-semibold text-text">{service.title}</h3>
      <p className="font-body text-sm text-muted">{service.description}</p>
      <span className="mt-auto flex items-center gap-1.5 font-body text-sm font-medium text-accent">
        Learn more
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
