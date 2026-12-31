import { ShieldAlert, Sliders, Code2, Maximize2, Sparkles, Lock, Headphones, CheckCircle2, RefreshCw } from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/data";

const icons = { ShieldAlert, Sliders, Code2, Maximize2, Sparkles, Lock, Headphones, CheckCircle2, RefreshCw };

export default function WhyChooseUs({ id }: { id?: string }) {
  return (
    <section id={id} className="site-container py-9 sm:py-12">
      <h2 className="mb-5 text-3xl font-semibold tracking-tight sm:mb-6">Why MedsTech</h2>
      <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_CHOOSE_US.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons] ?? RefreshCw;
          return (
            <details key={item.title} className="rounded-lg border border-brand-border bg-white px-4">
              <summary className="cursor-pointer py-3 text-sm font-semibold text-brand-red hover:underline">
                <Icon size={16} className="mx-1.5 inline-block align-text-bottom" aria-hidden="true" />
                {item.title}
              </summary>
              <p className="pb-3 text-sm leading-relaxed text-brand-muted">{item.description}</p>
            </details>
          );
        })}
      </div>
    </section>
  );
}
