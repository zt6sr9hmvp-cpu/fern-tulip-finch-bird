import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, type Product } from "@/lib/products";

function ProductLink({ product, detailed }: { product: Product; detailed: boolean }) {
  const body = (
    <>
      <span className="w-10 shrink-0 font-display text-lg tabular-nums text-muted transition-colors duration-150 group-hover:text-accent">
        {product.number}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-3">
          <span className="font-display text-2xl text-ink">{product.name}</span>
          {product.free ? (
            <span className="text-xs font-medium tracking-widest text-accent">FREE</span>
          ) : null}
        </span>
        <span className="mt-1 block text-sm text-muted">{detailed ? product.detail : product.summary}</span>
      </span>
      <span className="flex items-center gap-2 text-xs tracking-widest text-muted">
        {product.group}
        <ArrowUpRight className="size-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100" aria-hidden="true" />
      </span>
    </>
  );
  const className =
    "group flex flex-col gap-2 px-1 py-5 transition-colors duration-150 hover:bg-elevated sm:flex-row sm:items-baseline sm:gap-6 sm:px-3";
  if (product.slug === "formulaw") {
    return (
      <Link to="/formulaw" className={className}>
        {body}
      </Link>
    );
  }
  if (product.slug === "grove") {
    return (
      <Link to="/grove" className={className}>
        {body}
      </Link>
    );
  }
  if (product.slug === "lawyer-in-pocket") {
    return (
      <Link to="/pocket" className={className}>
        {body}
      </Link>
    );
  }
  return (
    <Link to="/products/$slug" params={{ slug: product.slug }} className={className}>
      {body}
    </Link>
  );
}

export function ProductIndex({
  detailed = false,
  slugs,
}: {
  detailed?: boolean;
  slugs?: string[];
}) {
  const list = slugs
    ? slugs.flatMap((slug) => {
        const product = PRODUCTS.find((item) => item.slug === slug);
        return product ? [product] : [];
      })
    : PRODUCTS;

  return (
    <ol className="divide-y divide-line border-y border-line">
      {list.map((product) => (
        <li key={product.slug}>
          <ProductLink product={product} detailed={detailed} />
        </li>
      ))}
    </ol>
  );
}
