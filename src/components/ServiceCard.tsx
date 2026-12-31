import Link from "next/link";
import { ArrowRight, ClipboardList, Cpu, Globe, Hospital, Smartphone, UserCheck } from "lucide-react";
import type { ServiceItem } from "@/lib/data";

const icons = { UserCheck, ClipboardList, Hospital, Globe, Smartphone, Cpu };

export default function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = icons[service.iconName as keyof typeof icons] ?? Cpu;

  return (
    <article className="rounded-xl border border-brand-border bg-white p-4">
      <Link href={`/services/${service.slug}`} className="group flex items-start gap-3 rounded-lg">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-softred text-brand-red">
          <Icon size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-brand-charcoal group-hover:text-brand-red group-hover:underline">{service.shortTitle}</h3>
          <p className="mt-1 text-sm leading-relaxed text-brand-muted">{service.summary}</p>
        </div>
        <ArrowRight size={17} className="mt-1 shrink-0 text-brand-red" aria-hidden="true" />
      </Link>

      <details className="mt-2 text-sm text-brand-muted">
        <summary className="cursor-pointer py-2 font-medium text-brand-red hover:underline">Features and details</summary>
        <div className="space-y-3 pt-1 leading-relaxed">
          <p>{service.shortDescription}</p>
          {service.targetAudience && <p><strong>Who it’s for</strong><br />{service.targetAudience.join(", ")}</p>}
          <ul className="list-disc space-y-1 pl-5">
            {service.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <p><strong>Technology</strong><br />{service.technologies.join(", ")}</p>
        </div>
      </details>
    </article>
  );
}
