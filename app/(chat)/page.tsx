// import { Chat } from "@/components/custom/chat";
// import { generateUUID } from "@/lib/utils";

// export default async function Page() {
//   const id = generateUUID();
//   return <Chat key={id} id={id} initialMessages={[]} />;
// }




import { Chat } from "@/components/custom/chat";
import { Main } from "@/components/custom/main";
import { generateUUID } from "@/lib/utils";

export default async function Page() {
  const id = generateUUID();
  return <Main />;
}
