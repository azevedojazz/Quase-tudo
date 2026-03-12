import Link from "next/link";

import { DashboardSessionTracker } from "@/components/providers/dashboard-session-tracker";
import { DashboardChart } from "@/components/ui/dashboard-chart";
import { EmptyState } from "@/components/ui/empty-state";
import { MetricCard } from "@/components/ui/metric-card";
import { StockBadge } from "@/components/ui/stock-badge";
import { formatDateTime, formatStock } from "@/lib/format";
import { movementLabels } from "@/lib/inventory";
import { getDashboardData } from "@/lib/queries";

export default async function DashboardPage() {
  const data = await getDashboardData();

  if (!data) {
    return null;
  }

  return (
    <section className="space-y-8">
      <DashboardSessionTracker />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
            Painel de hoje
          </p>
          <h1 className="mt-2 font-display text-5xl text-[var(--color-ink)]">
            Tudo sob controle em uma tela.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
            {data.organization.name}: Acompanhe estoque baixo, volume de
            movimentações e os últimos produtos alterados.
          </p>
        </div>
        <Link
          href="/products/new"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white"
        >
          Novo produto
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Produtos ativos"
          value={data.counts.totalProducts}
          helper="Catálogo pronto para vender e repor."
        />
        <MetricCard
          label="Abaixo do mínimo"
          value={data.counts.lowStock}
          helper="Itens que merecem reposição ou pausa na oferta."
        />
        <MetricCard
          label="Movimentações hoje"
          value={data.counts.todayMovements}
          helper="Entradas, saídas e ajustes registrados no dia."
        />
      </div>

      <div className="mt-8 mb-8">
        <DashboardChart data={data.chartData} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                Estoque em risco
              </p>
              <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
                O que está acabando primeiro.
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[var(--color-accent)]"
            >
              Ver Catálogo
            </Link>
          </div>
          <div className="mt-6 space-y-3">
            {data.lowStockProducts.length ? (
              data.lowStockProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--color-soft)] px-4 py-4 transition hover:translate-y-[-1px]"
                >
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      {product.name}
                    </p>
                    <p className="text-sm text-[var(--color-muted)]">
                      {formatStock(product.current_stock, product.unit_label)}{" "}
                      de {product.min_stock} mínimo
                    </p>
                  </div>
                  <StockBadge
                    currentStock={product.current_stock}
                    minStock={product.min_stock}
                  />
                </Link>
              ))
            ) : (
              <EmptyState
                title="Nenhum alerta crítico agora"
                description="Quando algum produto bater o estoque mínimo, ele aparece aqui para você repor primeiro o que gira mais rápido."
              />
            )}
          </div>
        </section>

        <section className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                Histórico recente
              </p>
              <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
                Últimas mudanças no estoque.
              </h2>
            </div>
            <Link
              href="/movements"
              className="text-sm font-semibold text-[var(--color-accent)]"
            >
              Abrir Histórico
            </Link>
          </div>
          <div className="mt-6 space-y-3">
            {data.recentMovements.length ? (
              data.recentMovements.map((movement) => (
                <div
                  key={movement.id}
                  className="rounded-2xl border border-[var(--color-line)] px-4 py-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[var(--color-ink)]">
                        {movement.product?.name ?? "Produto removido"}
                      </p>
                      <p className="text-sm text-[var(--color-muted)]">
                        {movementLabels[movement.type]} •{" "}
                        {formatDateTime(movement.occurred_at)}
                      </p>
                    </div>
                    <div className="text-right text-sm text-[var(--color-muted)]">
                      <p className="font-semibold text-[var(--color-ink)]">
                        {movement.quantity} un
                      </p>
                      <p>Saldo {movement.resulting_stock}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                title="Sem movimentações ainda"
                description="Assim que você registrar a primeira entrada ou saída, o Histórico aparece aqui com carimbo de data e saldo final."
                ctaHref="/products/new"
                ctaLabel="Cadastrar primeiro produto"
              />
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
