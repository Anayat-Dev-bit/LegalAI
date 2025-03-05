// "use client";

// import * as React from "react";
// import { cn } from "@/lib/utils";

// interface LoaderProps {
//   size?: "small" | "medium" | "large";
//   className?: string;
// }

// const Loader: React.FC<LoaderProps> = ({ size = "medium", className }) => {
//   const sizeClasses = {
//     small: "h-8 w-8 border-4", 
//     medium: "h-12 w-12 border-6",
//     large: "h-16 w-16 border-8",
//   };

//   return (
//     <div
//       className={cn(
//         "inline-block animate-spin rounded-full border-4 border-solid border-t-primary border-r-transparent border-b-primary border-l-transparent",
//         sizeClasses[size],
//         className
//       )}
//       role="status"
//       aria-label="Loading"
//       style={{
//         animation: "spin 1s linear infinite",
//       }}
//     />
//   );
// };

// // Add the keyframes for the spin animation
// const styles = `
// @keyframes spin {
//   0% {
//     transform: rotate(0deg);
//   }
//   100% {
//     transform: rotate(360deg);
//   }
// }
// `;

// // Append styles to the document head
// if (typeof document !== "undefined") {
//   const styleElement = document.createElement("style");
//   styleElement.textContent = styles;
//   document.head.appendChild(styleElement);
// }

// Loader.displayName = "Loader";

// export default Loader;


"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface LoaderProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

const Loader: React.FC<LoaderProps> = ({ size = "medium", className }) => {
  const sizeClasses = {
    small: "h-8 w-8 border-4", 
    medium: "h-12 w-12 border-6",
    large: "h-16 w-16 border-8",
  };

  return (
    <div
      className={cn(
        "inline-block animate-spin rounded-full border-4 border-solid border-t-[#00a689] border-r-transparent border-b-[#00a689] border-l-transparent",
        sizeClasses[size],
        className
      )}
      role="status"
      aria-label="Loading"
      style={{
        animation: "spin 1s linear infinite",
      }}
    />
  );
};

// Add the keyframes for the spin animation
const styles = `
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
`;

// Append styles to the document head
if (typeof document !== "undefined") {
  const styleElement = document.createElement("style");
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);
}

Loader.displayName = "Loader";

export default Loader;
