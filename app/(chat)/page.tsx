"use client";

import { useState } from "react";

import { Chat } from "@/components/custom/chat";
import { Main } from "@/components/custom/main";
import { Sidebar } from "@/components/custom/sidebar";
import { generateUUID } from "@/lib/utils";

export default function Page() {
  const [isOpen, setIsOpen] = useState(true);

  const id = generateUUID();
  return (
    <div>
      <Sidebar isSidebarOpen={setIsOpen} />
      <div>
        <Main />
      </div>
    </div>
  );
}
