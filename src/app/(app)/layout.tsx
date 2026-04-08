import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 pt-14">
        <Sidebar />
        <main className="flex-1 md:ml-60">
          {children}
        </main>
      </div>
    </div>
  );
}