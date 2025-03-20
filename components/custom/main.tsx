

// "use client";

// import { Sidebar } from "./sidebar";
// import { useState } from "react";
// import { Button } from "../ui/button";
// import Image from "next/image";

// export function Main() {
//   const [activeTab, setActiveTab] = useState("general");

//   return (
//     <div className="flex min-h-screen bg-gray-100 flex-col">
//       <div className="flex flex-1">
//         <Sidebar />
//         <div className="flex-1 flex flex-col justify-center items-center p-8 ml-0 md:ml-64">
//           <Image
//             src="/images/legal-icon.png"
//             height={60}
//             width={60}
//             alt="legal logo"
//             className="mb-6"
//           />
//           <div className="text-center">
//             <h1 className="text-4xl font-bold mb-8">Welcome to Legal AI</h1>
//             <div className="flex justify-center space-x-4 mb-8">
//               <Button onClick={() => setActiveTab("general")}>
//               Legal AI chat
//               </Button>
//               <Button onClick={() => setActiveTab("legal")}>
//               Generate Legal Documents
//               </Button>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md w-96">
//               {activeTab === "general" ? (
//                 <p>General Chat Content</p>
//               ) : (
//                 <p>Legal Chat Content</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//       <footer className="p-4 text-right text-gray-600 text-sm md:ml-64">
//         © 2025 Datalytics AI. All rights reserved.
//       </footer>
//     </div>
//   );
// }


"use client";

import { Sidebar } from "./sidebar";
import Link from "next/link";
import { Button } from "../ui/button";
import Image from "next/image";
import { FaFileContract, FaLightbulb, FaBalanceScale } from "react-icons/fa"; // Import icons from react-icons

export function Main() {
  return (
    <div className="flex min-h-screen bg-gray-100 flex-col">
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 flex flex-col justify-center items-center p-8 ml-0 md:ml-64">
          <Image
            src="/images/legal-icon.png"
            height={60}
            width={60}
            alt="legal logo"
            className="mb-6"
          />
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-8">Welcome to Legal AI</h1>
            <div className="flex justify-center space-x-4 mb-8">
              <Link href="/legalchat">
                <Button>Legal AI Chat</Button>
              </Link>
              <Link href="/generatedocuments">
                <Button>Generate Legal Documents</Button>
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl">
              <h2 className="text-2xl font-semibold mb-4">
                Legal AI – Your AI-powered legal assistant
              </h2>
              <p className="text-gray-600 mb-6">
                Generate legal documents or get expert AI legal insights.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <FaFileContract className="text-blue-500 text-xl" />
                  <p className="text-gray-700">
                    Draft a rental agreement for my apartment.
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <FaLightbulb className="text-yellow-500 text-xl" />
                  <p className="text-gray-700">
                    Explain the legal steps to start an LLC.
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <FaBalanceScale className="text-green-500 text-xl" />
                  <p className="text-gray-700">
                    What are my rights as a tenant?
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="p-4 text-right text-gray-600 text-sm md:ml-64">
        © 2025 Datalytics AI. All rights reserved.
      </footer>
    </div>
  );
}