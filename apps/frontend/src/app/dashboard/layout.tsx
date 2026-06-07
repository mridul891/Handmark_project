import DashboardLayoutView from "@/components/common/dashboard/dashboard-layout-view";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="xl:flex min-h-screen">
      <DashboardLayoutView>{children}</DashboardLayoutView>
    </div>
  );
}
