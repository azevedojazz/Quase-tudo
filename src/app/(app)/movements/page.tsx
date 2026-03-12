import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/format";
import { movementLabels } from "@/lib/inventory";
import { getMovementsData } from "@/lib/queries";

export default async function MovementsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const data = await getMovementsData(params);

  if (!data) {
    return null;
  }

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
          Histórico completo
        </p>
        <h1 className="mt-2 font-display text-5xl text-[var(--color-ink)]">
          Entradas, saídas e ajustes em ordem cronológica.
        </h1>
      </div>

      <form className="grid gap-4 rounded-[32px] border border-[var(--color-line)] bg-surface p-5 shadow-[0_20px_60px_rgba(7,30,54,0.07)] md:grid-cols-4 md:items-end">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Produto
          </span>
          <select
            name="productId"
            defaultValue={data.filters.productId}
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          >
            <option value="">Todos</option>
            {data.products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Tipo
          </span>
          <select
            name="type"
            defaultValue={data.filters.type}
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          >
            <option value="">Todos</option>
            <option value="in">Entrada</option>
            <option value="out">saída</option>
            <option value="adjustment">Ajuste</option>
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            De
          </span>
          <input
            type="date"
            name="from"
            defaultValue={data.filters.from}
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            até
          </span>
          <input
            type="date"
            name="to"
            defaultValue={data.filters.to}
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </label>
        <button className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] md:col-span-4 md:justify-self-start">
          Aplicar filtros
        </button>
      </form>

      {data.movements.length ? (
        <div className="space-y-3">
          {data.movements.map((movement) => (
            <article
              key={movement.id}
              className="rounded-[28px] border border-[var(--color-line)] bg-surface p-5 shadow-[0_20px_60px_rgba(7,30,54,0.07)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-[var(--color-ink)]">
                    {movement.product?.name ?? "Produto removido"}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    {movementLabels[movement.type]} •{" "}
                    {formatDateTime(movement.occurred_at)}
                  </p>
                </div>
                <div className="text-right text-sm text-[var(--color-muted)]">
                  <p className="font-semibold text-[var(--color-ink)]">
                    Quantidade {movement.quantity}
                  </p>
                  <p>Saldo final {movement.resulting_stock}</p>
                </div>
              </div>
              {movement.note ? (
                <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                  {movement.note}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nenhum registro encontrado"
          description="Ajuste os filtros ou volte ao Catálogo para registrar a primeira entrada ou saída."
          ctaHref="/products"
          ctaLabel="Voltar ao Catálogo"
        />
      )}
    </section>
  );
}
