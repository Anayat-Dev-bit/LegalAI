"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import axios from "axios";

import Cookies from "js-cookie";
import { Main } from "@/app/(auth)/dashboard/main";
import { SidebarProvider } from "./context/SidebarContext";
import { Sidebar } from "@/components/custom/sidebar";

export default function Page() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  return (
    <div>
      <Main />
    </div>
  );
}
//   return (
//     <SidebarProvider>
//       <div className="flex">
//         <Sidebar />
//         <Main />
//       </div>
//     </SidebarProvider>
//   );
// }

// "use client";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";

// export default function Page() {
//   return <div>{}</div>;
// }
