import { ReactNode } from "react";
import { redirect } from "next/navigation";

import DashboardLayout from "@/components/layouts/Dashboard";
import { getCurrentUser } from "@/helpers/auth";

export default async function DashboardRouteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/");
  }

  return (
    <DashboardLayout userRole={user.role}>{children}</DashboardLayout>
  );
}
