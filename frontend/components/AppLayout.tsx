import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <Sidebar />

      <div className="min-h-screen lg:ml-64">
        <Topbar />

        <main className="min-h-[calc(100vh-72px)] p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}