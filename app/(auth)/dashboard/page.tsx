"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import axios from "axios";


import Cookies from "js-cookie";
import { Main } from "@/components/custom/main";
export default function Page() {
   const router = useRouter();
  const [loading, setLoading] = useState(true);

  return (
    <div >
      <Main/>
    </div>
  );
}





