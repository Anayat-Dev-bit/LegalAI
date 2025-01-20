"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";

import { AuthForm } from "@/components/custom/auth-form";
import { SubmitButton } from "@/components/custom/submit-button";

export default function Page() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
  
    const { username, email, password, confirmPassword } = formData;
  
    if (password !== confirmPassword) {
      toast.error("Password and Confirm Password must match!");
      return;
    }
  
    setLoading(true);
  
    try {
      const response = await axios.post("http://192.168.100.12:8001/auth/api/signup", {
        username,
        email,
        password,
      });
  
      if (response.data.status === 200 && response.data?.message === "User Created Successfully.") {
        toast.success("Account created successfully!");
        router.push("/login");
      } else {
        toast.error("Failed to create an account. Please try again.");
      }
    } catch (error: any) {
      if (error.response?.status === 400) {
        toast.error("Account already exists or invalid data provided.");
      } else {
        toast.error("Failed to sign up. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-background">
      <div className="w-full max-w-md overflow-hidden rounded-2xl gap-12 flex flex-col">
        <div className="flex flex-col items-center justify-center gap-2 px-4 text-center sm:px-16">
          <h3 className="text-xl font-semibold dark:text-zinc-50">Sign Up</h3>
          <p className="text-sm text-gray-500 dark:text-zinc-400">
            Create an account with your email and password
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-4 sm:px-16">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
          <SubmitButton >
            {loading ? "Signing up..." : "Sign Up"}
          </SubmitButton>
          <p className="text-center text-sm text-gray-600 mt-4 dark:text-zinc-400">
            {"Already have an account? "}
            <Link
              href="/login"
              className="font-semibold text-gray-800 hover:underline dark:text-zinc-200"
            >
              Sign in
            </Link>
            {" instead."}
          </p>
        </form>
      </div>
    </div>
  );
}




// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useActionState, useEffect, useState } from "react";
// import { toast } from "sonner";

// import { AuthForm } from "@/components/custom/auth-form";
// import { SubmitButton } from "@/components/custom/submit-button";

// import { register, RegisterActionState } from "../actions";

// export default function Page() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [state, formAction] = useActionState<RegisterActionState, FormData>(
//     register,
//     {
//       status: "idle",
//     },
//   );

//   useEffect(() => {
//     if (state.status === "user_exists") {
//       toast.error("Account already exists");
//     } else if (state.status === "failed") {
//       toast.error("Failed to create account");
//     } else if (state.status === "invalid_data") {
//       toast.error("Failed validating your submission!");
//     } else if (state.status === "success") {
//       toast.success("Account created successfully");
//       router.refresh();
//     }
//   }, [state, router]);

//   const handleSubmit = (formData: FormData) => {
//     setEmail(formData.get("email") as string);
//     formAction(formData);
//   };

//   return (
//     <div className="flex h-screen w-screen items-center justify-center bg-background">
//       <div className="w-full max-w-md overflow-hidden rounded-2xl gap-12 flex flex-col">
//         <div className="flex flex-col items-center justify-center gap-2 px-4 text-center sm:px-16">
//           <h3 className="text-xl font-semibold dark:text-zinc-50">Sign Up</h3>
//           <p className="text-sm text-gray-500 dark:text-zinc-400">
//             Create an account with your email and password
//           </p>
//         </div>
//         <AuthForm action={handleSubmit} defaultEmail={email}>
//           <SubmitButton>Sign Up</SubmitButton>
//           <p className="text-center text-sm text-gray-600 mt-4 dark:text-zinc-400">
//             {"Already have an account? "}
//             <Link
//               href="/login"
//               className="font-semibold text-gray-800 hover:underline dark:text-zinc-200"
//             >
//               Sign in
//             </Link>
//             {" instead."}
//           </p>
//         </AuthForm>
//       </div>
//     </div>
//   );
// }
