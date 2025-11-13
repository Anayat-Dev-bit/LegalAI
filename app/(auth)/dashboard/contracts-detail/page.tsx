







"use client";

import { Attachment, Message } from "ai";
import { useChat } from "ai/react";
import { useState } from "react";

import { Suspense } from "react";
import ContractsDetailPage from "@/components/custom/contractdetail";


export default function Page() {
 

  return (
    <Suspense fallback={<div>Loading...</div>}>

   <ContractsDetailPage/>
    </Suspense>
  );
}
