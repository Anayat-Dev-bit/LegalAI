// components/custom/LayoutWrapper.tsx
"use client";

import { usePathname } from "next/navigation";
// import Header from "@/components/custom/header";
// import Footer from "@/components/custom/footer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard") || pathname === "/protecchat" || pathname === "/setting"|| pathname === "/emailbreach" || pathname === "/latestbreaches" || pathname === "/pricing"
  || pathname === "/success"  ||
 pathname.startsWith("/history") 

  return (
    <>
      {/* {!isDashboard && <Header />} */}
      {children}
      {/* {!isDashboard && <Footer />} */}
    </>
  );
}
