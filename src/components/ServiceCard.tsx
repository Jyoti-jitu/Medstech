import Link from "next/link";
import { ArrowRight, ClipboardList, Cpu, Globe, Hospital, Smartphone, UserCheck } from "lucide-react";
import type { ServiceItem } from "@/lib/data";

const icons = { UserCheck, ClipboardList, Hospital, Globe, Smartphone, Cpu };

export default function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = icons[service.iconName as keyof typeof icons] ?? Cpu;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex items-start gap-4 rounded-xl border border-brand-border bg-white p-5 transition-colors hover:border-brand-red hover:bg-brand-softred/30"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-softred text-brand-red">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-brand-charcoal group-hover:text-brand-red">{service.shortTitle}</h3>
        <p className="mt-1 text-sm leading-relaxed text-brand-muted">{service.shortDescription}</p>
      </div>
      <ArrowRight size={18} className="mt-1 shrink-0 text-brand-red" aria-hidden="true" />
    </Link>
  );
}
