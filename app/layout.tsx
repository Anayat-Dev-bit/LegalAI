// import { Metadata } from "next";
// import { Toaster } from "sonner";

// import { Navbar } from "@/components/custom/navbar";
// import { ThemeProvider } from "@/components/custom/theme-provider";

// import "./globals.css";

// export const metadata: Metadata = {
//   metadataBase: new URL("https://gemini.vercel.ai"),
//   title: "LegalAI",
//   description: "Next.js chatbot template using the AI SDK and Gemini.",
// };

// export default async function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className="antialiased">
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="system"
//           enableSystem
//           disableTransitionOnChange
//         >
//           <Toaster position="top-center" />
//           {children}
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
import { Metadata } from "next";
import { Toaster } from "sonner";

import { Navbar } from "@/components/custom/navbar";
import { ThemeProvider } from "@/components/custom/theme-provider";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gemini.vercel.ai"),
  title: "LegalAI",
  description: "Next.js chatbot template using the AI SDK and Gemini.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster position="top-center" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
