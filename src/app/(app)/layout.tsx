import { redirect } from "next/navigation";

import { AppNavigation } from "@/components/ui/app-navigation";
import { SetupRequired } from "@/components/ui/setup-required";
import { requireOrganization } from "@/lib/auth";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await requireOrganization();

  if (!session.configured) {
    return <SetupRequired />;
  }

  if (!session.user || !session.organization) {
    redirect("/auth");
  }

  return (
    <div className="page-shell min-h-screen pb-24 lg:pb-0">
      <AppNavigation
        organizationName={session.organization.name}
        userEmail={session.user.email ?? "sem-email"}
      />
      <main className="mx-auto max-w-7xl px-5 pb-12 pt-5 sm:px-8 lg:pl-[21rem] lg:pr-10 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
