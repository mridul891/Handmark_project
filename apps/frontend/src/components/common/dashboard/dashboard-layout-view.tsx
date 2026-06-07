"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayoutView({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const pathname = usePathname();

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileSidebarOpen(false);
  }

  return (
    <>
      <Sidebar
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
        isCollapsed={isDesktopCollapsed}
        toggleCollapse={() => setIsDesktopCollapsed((prev) => !prev)}
        // initialUserRole={defaultUserRole}
      />

      {/* Main Content Wrapper */}
      <div
        className={`flex-1 min-w-0 flex flex-col bg-[rgba(171,154,0,0.08)] transition-[margin] duration-300 ml-0 ${
          isDesktopCollapsed ? "xl:ml-20" : "xl:ml-70"
        }`}
      >
        {/* Header */}
        <Header onMenuClick={() => setIsMobileSidebarOpen(true)} />

        {/* Main Content Area */}
        <main className="flex-1 py-4 px-4 lg:p-6 xl:px-10  overflow-auto">
          {children}
        </main>
      </div>
    </>
  );
}
