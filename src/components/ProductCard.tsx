import type { ProductItem } from "@/lib/data";

interface ProductCardProps {
  product: ProductItem;
  onRequestDemo: (productName: string) => void;
  headingLevel?: 2 | 3;
}

export default function ProductCard({ product, onRequestDemo, headingLevel = 2 }: ProductCardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";

  return (
    <article className="flex flex-col items-start rounded-xl border border-brand-border bg-white p-4 sm:p-5">
      <Heading className="text-lg font-semibold text-brand-charcoal">{product.name}</Heading>
      <p className="mt-1 text-sm leading-relaxed text-brand-muted">{product.summary}</p>
      <details className="mt-2 w-full text-sm text-brand-muted">
        <summary className="cursor-pointer py-2 font-medium text-brand-red hover:underline">Features and specs</summary>
        <div className="space-y-3 pb-2 pt-1 leading-relaxed">
          <div>
            <p className="font-semibold text-brand-charcoal">{product.tagline}</p>
            <p className="mt-1">{product.overview}</p>
          </div>
          <div>
            <p className="font-semibold text-brand-charcoal">Features</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {product.keyFeatures.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-brand-charcoal">Benefits</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {product.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
          </div>
          {product.stats && (
            <dl className="space-y-1 rounded-lg bg-brand-lightgrey p-3">
              {product.stats.map(({ label, value }) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-3">
                  <dt>{label}</dt>
                  <dd className="font-medium text-brand-charcoal">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </details>
      <button
        type="button"
        className="premium-button button-outline mt-2"
        aria-label={`Request demo for ${product.name}`}
        onClick={() => onRequestDemo(product.name)}
      >
        Request demo
      </button>
    </article>
  );
}
