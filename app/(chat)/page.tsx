import { Chat } from "@/components/custom/chat";
import { generateUUID } from "@/lib/utils";

export default async function Page() {
  const id = generateUUID();
  return <Chat key={id} id={id} initialMessages={[]} />;
}

// "use client"; 

// import { useSearchParams } from "next/navigation";
// import { Chat } from "@/components/custom/chat";
// import { generateUUID } from "@/lib/utils";

// export default function ChatWrapper() {
//   const searchParams = useSearchParams();
//   const id = searchParams.get("id") || generateUUID();

//   return <Chat key={id} id={id} initialMessages={[]} />;
// }
