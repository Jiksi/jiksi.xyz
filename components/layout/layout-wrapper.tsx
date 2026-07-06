"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function LayoutWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLinktree = pathname === "/linktree";

  if (isLinktree) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-svh flex flex-col justify-between p-[0_2rem_2rem_2rem] bg-white text-gray-900">
      <Header />
      <main className="max-w-[60ch] grow mx-auto w-full space-y-6 pt-6">
        {children}
      </main>
      <Footer />
    </div>
  );
}
