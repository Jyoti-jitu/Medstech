import type { ProductItem } from "@/lib/data";

interface ProductCardProps {
  product: ProductItem;
  onRequestDemo: (productName: string) => void;
}

export default function ProductCard({ product, onRequestDemo }: ProductCardProps) {
  return (
    <article className="flex flex-col items-start rounded-xl border border-brand-border bg-white p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-brand-charcoal">{product.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-brand-muted">{product.tagline}</p>
      <details className="mb-auto mt-2 w-full text-sm">
        <summary className="cursor-pointer py-3 font-medium text-brand-red hover:underline">Features</summary>
        <ul className="mb-3 list-disc space-y-1.5 pl-5 text-brand-muted">
          {product.keyFeatures.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </details>
      <button
        type="button"
        className="premium-button button-outline mt-3"
        aria-label={`Request demo for ${product.name}`}
        onClick={() => onRequestDemo(product.name)}
      >
        Request demo
      </button>
    </article>
  );
}
