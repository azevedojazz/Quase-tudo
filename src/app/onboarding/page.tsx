import { redirect } from "next/navigation";

import { OnboardingForm } from "@/components/forms/onboarding-form";
import { LogoMark } from "@/components/ui/logo-mark";
import { SetupRequired } from "@/components/ui/setup-required";
import { getSessionContext } from "@/lib/auth";

export default async function OnboardingPage() {
  const session = await getSessionContext();

  if (!session.configured) {
    return <SetupRequired />;
  }

  if (!session.user) {
    redirect("/auth");
  }

  if (session.organization) {
    redirect("/dashboard");
  }

  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <section className="rounded-[36px] bg-surface/85 p-8 shadow-[var(--shadow-shell)] sm:p-10">
          <LogoMark />
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
            Primeiro acesso
          </p>
          <h1 className="mt-4 font-display text-5xl leading-none text-[var(--color-ink)]">
            Crie o espaço da sua loja.
          </h1>
          <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
            O sistema trabalha com uma empresa por conta. Em menos de dois minutos
            você já cai no Painel vazio, pronta para cadastrar o primeiro produto.
          </p>
          <div className="mt-8 rounded-[28px] bg-[var(--color-soft)] p-5 text-sm leading-7 text-[var(--color-muted)]">
            Sugestão: use o mesmo nome pelo qual as clientes reconhecem sua loja
            no Instagram ou no WhatsApp.
          </div>
        </section>
        <section className="rounded-[36px] border border-[var(--color-line)] bg-surface p-8 shadow-[var(--shadow-shell)] sm:p-10">
          <OnboardingForm
            email={session.user.email ?? "sem-email"}
            defaultOwnerName={session.profile?.full_name}
          />
        </section>
      </div>
    </main>
  );
}
