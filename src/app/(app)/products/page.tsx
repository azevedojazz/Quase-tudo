import Image from "next/image";
import Link from "next/link";

import { EmptyState } from "@/components/ui/empty-state";
import { StockBadge } from "@/components/ui/stock-badge";
import { formatStock } from "@/lib/format";
import { getProductsData, getUniqueCategories } from "@/lib/queries";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const params = await searchParams;
  const [data, categories] = await Promise.all([
    getProductsData(params.search, params.category),
    getUniqueCategories(),
  ]);

  if (!data) {
    return null;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
            Catálogo
          </p>
          <h1 className="mt-2 font-display text-5xl text-[var(--color-ink)]">
            Seu catálogo de produtos.
          </h1>
        </div>
        <Link
          href="/products/new"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white"
        >
          Novo produto
        </Link>
      </div>

      <form className="rounded-[28px] border border-[var(--color-line)] bg-surface p-5 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Buscar por nome, SKU ou categoria
          </span>
          <div className="flex flex-wrap gap-3">
            <input
              type="search"
              name="search"
              defaultValue={data.searchTerm}
              className="h-12 min-w-[240px] flex-1 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-sm outline-none focus:border-[var(--color-accent)]"
              placeholder="Ex.: vestido, VST-2201, moda praia"
            />
            <button className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)]">
              Filtrar
            </button>
          </div>
        </label>

        {/* Category Pills */}
        {categories.length > 0 && (
          <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Link
              href={params.search ? `/products?search=${params.search}` : "/products"}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                !params.category
                  ? "bg-[var(--color-ink)] text-white"
                  : "bg-[var(--color-soft)] text-[var(--color-ink)] hover:bg-[var(--color-line)]"
              }`}
            >
              Todos
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}${
                  params.search ? `&search=${params.search}` : ""
                }`}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  params.category === cat
                    ? "bg-[var(--color-ink)] text-white"
                    : "bg-[var(--color-soft)] text-[var(--color-ink)] hover:bg-[var(--color-line)]"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        )}
      </form>

      {data.products.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {data.products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="grid gap-4 rounded-[32px] border border-[var(--color-line)] bg-surface p-5 shadow-[0_20px_60px_rgba(7,30,54,0.07)] sm:grid-cols-[120px_1fr]"
            >
              <div className="overflow-hidden rounded-[24px] bg-[var(--color-soft)]">
                {product.photoUrl ? (
                  <Image
                    src={product.photoUrl}
                    alt={product.name}
                    width={240}
                    height={240}
                    unoptimized
                    className="h-full min-h-[120px] w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[120px] items-center justify-center text-sm font-semibold text-[var(--color-muted)]">
                    Sem foto
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-[var(--color-ink)]">
                      {product.name}
                    </p>
                    <p className="text-sm text-[var(--color-muted)]">
                      {product.category || "Sem categoria"}{" "}
                      {product.sku ? `• ${product.sku}` : ""}
                    </p>
                  </div>
                  <StockBadge
                    currentStock={product.current_stock}
                    minStock={product.min_stock}
                  />
                </div>
                <div className="grid gap-3 text-sm text-[var(--color-muted)] sm:grid-cols-3">
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      Saldo atual
                    </p>
                    <p>
                      {formatStock(product.current_stock, product.unit_label)}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      mínimo
                    </p>
                    <p>
                      {product.min_stock} {product.unit_label}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      Status
                    </p>
                    <p>{product.is_active ? "Ativo" : "Arquivado"}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nenhum produto encontrado"
          description="Tente buscar por outro nome ou cadastre um novo produto."
          ctaHref="/products/new"
          ctaLabel="Novo produto"
        />
      )}
    </section>
  );
}
