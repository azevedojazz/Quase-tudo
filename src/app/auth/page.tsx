import Link from "next/link";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/forms/auth-form";
import { OAuthButton } from "@/components/forms/oauth-button";
import { LogoMark } from "@/components/ui/logo-mark";
import { SetupRequired } from "@/components/ui/setup-required";
import { getSessionContext } from "@/lib/auth";

export default async function AuthPage() {
  const session = await getSessionContext();

  if (!session.configured) {
    return <SetupRequired />;
  }

  if (session.user) {
    redirect(session.organization ? "/dashboard" : "/onboarding");
  }

  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[36px] bg-[var(--color-ink)] p-8 text-[var(--color-paper)] shadow-[0_24px_70px_rgba(7,30,54,0.24)] sm:p-10">
          <LogoMark compact />
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-paper)]/70">
            Acesso ao sistema
          </p>
          <h1 className="mt-4 font-display text-5xl leading-none">
            Entre sem senha.
          </h1>
          <p className="mt-4 max-w-md text-base leading-8 text-[var(--color-paper)]/80">
            O login principal acontece pelo Google para zero atritos. Em um clique você
            cria o espaço da sua empresa e começa a cadastrar os produtos.
          </p>
          <div className="mt-8 rounded-[28px] bg-surface/10 p-5 text-sm leading-7 text-[var(--color-paper)]/80">
            Recomendação: você pode instalar o aplicativo (PWA) no seu celular
            após o login para acesso instantâneo na tela inicial.
          </div>
        </section>
        <section className="rounded-[36px] border border-[var(--color-line)] bg-surface p-8 shadow-[var(--shadow-shell)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Acesso seguro
          </p>
          <h2 className="mt-3 font-display text-4xl text-[var(--color-ink)]">
            Entre na sua conta.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
            Ainda não tem conta? Faça login com o Google e criamos seu acesso
            automaticamente.
          </p>
          <div className="mt-8">
            <OAuthButton />
            <AuthForm />
          </div>
          <p className="mt-6 text-sm text-[var(--color-muted)]">
            Voltou para o site e algo falhou?{" "}
            <Link
              className="font-semibold text-[var(--color-accent)]"
              href="/auth/error"
            >
              Verificar página de erro
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
