// import { Input } from "../ui/input";
// import { Label } from "../ui/label";

// export function AuthForm({
//   action,
//   children,
//   defaultEmail = "",
// }: {
//   action: any;
//   children: React.ReactNode;
//   defaultEmail?: string;
// }) {
//   return (
//     <form action={action} className="flex flex-col gap-4 px-4 sm:px-16">
//       <div className="flex flex-col gap-2">
//         <Label
//           htmlFor="email"
//           className="text-zinc-600 font-normal dark:text-zinc-400"
//         >
//           Email Address
//         </Label>

//         <Input
//           id="email"
//           name="email"
//           className="bg-muted text-md md:text-sm border-none"
//           type="email"
//           placeholder="user@acme.com"
//           autoComplete="email"
//           required
//           defaultValue={defaultEmail}
//         />

//         <Label
//           htmlFor="password"
//           className="text-zinc-600 font-normal dark:text-zinc-400"
//         >
//           Password
//         </Label>

//         <Input
//           id="password"
//           name="password"
//           className="bg-muted text-md md:text-sm border-none"
//           type="password"
//           required
//         />
//       </div>

//       {children}
//     </form>
//   );
// }

"use client";

import { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Eye, EyeOff } from "lucide-react";

export function AuthForm({
  action,
  children,
  defaultEmail = "",
}: {
  action: any;
  children: React.ReactNode;
  defaultEmail?: string;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="flex flex-col gap-4 px-4 sm:px-16">
      <div className="flex flex-col gap-2">
        <Label
          htmlFor="email"
          className="text-zinc-600 font-normal dark:text-zinc-400"
        >
          Email Address
        </Label>

        <Input
          id="email"
          name="email"
          className="bg-muted text-md md:text-sm border-none"
          type="email"
          placeholder="user@acme.com"
          autoComplete="email"
          required
          defaultValue={defaultEmail}
        />

        {/* PASSWORD FIELD WITH EYE ICON */}
        <Label
          htmlFor="password"
          className="text-zinc-600 font-normal dark:text-zinc-400"
        >
          Password
        </Label>

        <div className="relative">
          <Input
            id="password"
            name="password"
            className="bg-muted text-md md:text-sm border-none pr-10"
            type={showPassword ? "text" : "password"}
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-zinc-500"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {children}
    </form>
  );
}
