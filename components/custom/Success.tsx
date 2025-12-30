// "use client";

// import { useEffect, useState } from "react";

// interface DocuSignResponse {
//   status: number;
//   message: string;
//   result: {
//     contract_id: number;
//     signed_pdf_url: string;
//     redirection_url: string;
//   };
// }

// export default function ContractSignedPage() {
//   const [signedPdfUrl, setSignedPdfUrl] = useState<string | null>(null);

//   useEffect(() => {
//     // Backend ne redirection_url JSON me diya hai
//     // Hum usko fetch karke set karenge
//     async function fetchSignedContract() {
//       try {
//         const res = await fetch(
//           "http://192.168.18.43:8002/legal/docu_sign_redirect?envelopeId=YOUR_ENVELOPE_ID&contract_id=664"
//         );

//         const data: DocuSignResponse = await res.json();

//         // Set the PDF URL
//         setSignedPdfUrl(data.result.signed_pdf_url);

//         // Optionally, redirect automatically to the redirection_url
//         // window.location.href = data.result.redirection_url;
//       } catch (err) {
//         console.error("Error fetching signed contract:", err);
//       }
//     }

//     fetchSignedContract();
//   }, []);

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="text-center space-y-4">
//         <h1 className="text-2xl font-semibold text-green-600">
//           ✅ Document Signed Successfully
//         </h1>

//         {signedPdfUrl && (
//           <a
//             href={signedPdfUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-600 underline"
//           >
//             View Signed PDF
//           </a>
//         )}
//       </div>
//     </div>
//   );
// }

// {
//     "status": 200,
//     "message": "Document signed successfully",
//     "result": {
//         "contract_id": 664,
//         "signed_pdf_url": "https://legalai-s3.s3.amazonaws.com/signed_contract_664_92153_1766036909.pdf"
//     }
// }

// 302 Redirect
// Location:
// http://localhost:3000/contracts/success
//   ?contract_id=664
//   &signed_pdf_url=https://legalai-s3.s3.amazonaws.com/....

// 👉 Iska matlab:

// DocuSign finish hota hai

// Browser backend API hit karta hai

// Backend 302 redirect bhejta hai

// Browser automatically frontend page open karta hai

// Tumhara page.tsx render hota hai

// Signed PDF link show ho jata hai

// ✔️ Exactly jo tum chah rahe ho
