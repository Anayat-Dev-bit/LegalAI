// "use client";

// import { SidebarProvider } from "@/app/(auth)/dashboard/context/SidebarContext";
// import { Main } from "@/app/(auth)/dashboard/main";
// import { Sidebar } from "@/components/custom/sidebar";
// import { useState } from "react";

// export default function Page() {
//   const [isOpen, setIsOpen] = useState(true);

//   return (
//     <SidebarProvider>
//       <div className="flex">
//         {/* <Sidebar /> */}
//         <Sidebar isOpen={isOpen} onToggle={setIsOpen} />

//         <Main />
//       </div>
//     </SidebarProvider>
//   );
// }
"use client";

import { SidebarProvider } from "@/app/(auth)/dashboard/context/SidebarContext";
import { Main } from "@/app/(auth)/dashboard/main";
import { Sidebar } from "@/components/custom/sidebar";

export default function Page() {
  return (
    <div className="w-full min-h-screen">
      <SidebarProvider>
        <div className="flex">
          <Sidebar />
          <Main />
        </div>
      </SidebarProvider>
    </div>
  );
}
