import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { Toaster } from "@/components/ui/sonner"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <section className="w-[320px]">
        <Sidebar />
      </section>
      <div className="flex-1">
        <header className="h-20">
          <Header />
        </header>
        <main className="bg-gray-100 overflow-y-auto hide-scrollbar" style={{ height: "calc(100vh - 80px)" }}>
          {children}
        </main>
        <Toaster />
      </div>
    </div>
  );
}
