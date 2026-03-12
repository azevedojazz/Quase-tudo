import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MovementForm } from "@/components/forms/movement-form";
import { ProductForm } from "@/components/forms/product-form";
import { StockBadge } from "@/components/ui/stock-badge";
import { formatDateTime, formatStock } from "@/lib/format";
import { movementLabels } from "@/lib/inventory";
import { getProductDetail, getUniqueCategories } from "@/lib/queries";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [data, categories] = await Promise.all([
    getProductDetail(id),
    getUniqueCategories(),
  ]);

  if (!data) {
    return null;
  }

  if (!data.product) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
            Produto
          </p>
          <h1 className="mt-2 font-display text-5xl text-[var(--color-ink)]">
            {data.product.name}
          </h1>
          <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
            {data.product.category || "Sem categoria"}{" "}
            {data.product.sku ? `• ${data.product.sku}` : ""}
          </p>
        </div>
        <Link
          href="/products"
          className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)]"
        >
          Voltar ao catálogo
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
        <aside className="space-y-6">
          <section className="overflow-hidden rounded-[32px] border border-[var(--color-line)] bg-surface shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
            <div className="bg-[var(--color-soft)] p-4">
              {data.product.photoUrl ? (
                <Image
                  src={data.product.photoUrl}
                  alt={data.product.name}
                  width={720}
                  height={720}
                  unoptimized
                  className="h-72 w-full rounded-[24px] object-cover"
                />
              ) : (
                <div className="flex h-72 items-center justify-center rounded-[24px] border border-dashed border-[var(--color-line)] bg-surface text-sm font-semibold text-[var(--color-muted)]">
                  Sem foto cadastrada
                </div>
              )}
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-[var(--color-muted)]">
                    Saldo atual
                  </p>
                  <p className="font-display text-4xl text-[var(--color-ink)]">
                    {formatStock(
                      data.product.current_stock,
                      data.product.unit_label,
                    )}
                  </p>
                </div>
                <StockBadge
                  currentStock={data.product.current_stock}
                  minStock={data.product.min_stock}
                />
              </div>
              <div className="grid gap-3 text-sm text-[var(--color-muted)] sm:grid-cols-2">
                <div className="rounded-2xl bg-[var(--color-soft)] p-4">
                  <p className="font-semibold text-[var(--color-ink)]">
                    Estoque mínimo
                  </p>
                  <p>
                    {data.product.min_stock} {data.product.unit_label}
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--color-soft)] p-4">
                  <p className="font-semibold text-[var(--color-ink)]">
                    Status
                  </p>
                  <p>{data.product.is_active ? "Ativo" : "Arquivado"}</p>
                </div>
              </div>
            </div>
          </section>
          <MovementForm
            productId={data.product.id}
            returnTo={`/products/${data.product.id}`}
          />
        </aside>

        <div className="space-y-6">
          <section className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Editar cadastro
            </p>
            <div className="mt-5">
              <ProductForm mode="update" product={data.product} categories={categories} />
            </div>
          </section>

          <section className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  Últimos registros
                </p>
                <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
                  Histórico deste produto.
                </h2>
              </div>
              <Link
                href={`/movements?productId=${data.product.id}`}
                className="text-sm font-semibold text-[var(--color-accent)]"
              >
                Abrir lista completa
              </Link>
            </div>
            <div className="mt-6 space-y-3">
              {data.movements.length ? (
                data.movements.map((movement) => (
                  <div
                    key={movement.id}
                    className="rounded-2xl border border-[var(--color-line)] px-4 py-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-[var(--color-ink)]">
                          {movementLabels[movement.type]}
                        </p>
                        <p className="text-sm text-[var(--color-muted)]">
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
                    {movement.note ? (
                      <p className="mt-3 text-sm text-[var(--color-muted)]">
                        {movement.note}
                      </p>
                    ) : null}
                  </div>
                ))
              ) : (
                <div className="rounded-2xl bg-[var(--color-soft)] px-4 py-5 text-sm text-[var(--color-muted)]">
                  Ainda não há movimentações registradas para este item.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
