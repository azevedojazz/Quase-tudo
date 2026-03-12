import Link from "next/link";

import { ProductForm } from "@/components/forms/product-form";
import { getUniqueCategories } from "@/lib/queries";

export default async function NewProductPage() {
  const categories = await getUniqueCategories();

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
            Novo cadastro
          </p>
          <h1 className="mt-2 font-display text-5xl text-[var(--color-ink)]">
            Coloque o primeiro produto no ar.
          </h1>
        </div>
        <Link
          href="/products"
          className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)]"
        >
          Voltar ao Catálogo
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <section className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Checklist rápido
          </p>
          <ul className="mt-4 space-y-4 text-sm leading-7 text-[var(--color-muted)]">
            <li>Use um nome reconhecível para cliente final.</li>
            <li>Defina o estoque mínimo com base na velocidade de reposição.</li>
            <li>
              Se já tiver peças em mãos, preencha o estoque inicial para registrar
              o ponto de partida.
            </li>
            <li>
              Adicione foto quando ela ajudar a diferenciar variações visualmente
              parecidas.
            </li>
          </ul>
        </section>
        <section className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
          <ProductForm mode="create" categories={categories} />
        </section>
      </div>
    </section>
  );
}
