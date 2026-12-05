import { createFileRoute } from "@tanstack/react-router";
import { ProductIndex } from "@/components/product-index";

export const Route = createFileRoute("/products/")({
  head: () => ({ meta: [{ title: "Instruments — Intercity Law" }] }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-muted">REGISTER</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Law on one side. Finance on the other.</h1>
        <p className="mt-4 text-base text-muted">
          FormuLaw covers the business before a report is written. The Grove and the pocket are for
          the moment itself. The finance instruments price a debt, a round, an option, and a
          settlement. None of this is a retainer.
        </p>
      </header>
      <ProductIndex detailed />
    </div>
  );
}
