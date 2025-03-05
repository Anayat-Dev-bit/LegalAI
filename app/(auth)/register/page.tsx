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

  // const handleSubmit = async (event: React.FormEvent) => {
  //   event.preventDefault();
  //   console.log("Submit function triggered"); 
  //   const { username, email, password, confirmPassword } = formData;
  
  //   if (password !== confirmPassword) {
  //     toast.error("Password and Confirm Password must match!");
  //     return;
  //   }
  
  //   setLoading(true);
  
  //   try {
  //     const response = await axios.post("http://192.168.100.42:8000/auth/api/signup", {
  //       username,
  //       email,
  //       password,
  //     });
  //     console.log(username , email ,password ,"credentials")

  // console.log(response,"signup")
  //     if (response.data.status === 200 && response.data?.message === "User Created Successfully.") {
  //       toast.success("Account created successfully!");
  //       router.push("/login");
  //       console.log(response,"signup")

  //     } else {
  //       toast.error("Failed to create an account. Please try again.");
  //     }
  //   } catch (error: any) {
  //     if (error.response?.status === 400) {
  //       toast.error("Account already exists or invalid data provided.");
  //     } else {
  //       toast.error("Failed to sign up. Please check your connection.");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    console.log("Submit function triggered"); 
    const { username, email, password, confirmPassword } = formData;
  
    if (password !== confirmPassword) {
      toast.error("Password and Confirm Password must match!");
      return;
    }
  
    setLoading(true);
  
    try {
      console.log("Sending API request...");
      const response = await axios.post(      `${process.env.NEXT_PUBLIC_API_URL}/auth/api/signup`
        , {
        username,
        email,
        password,
      });
  
      console.log("API Response:", response);
  
      // Handle success based on API response
      if (response.status === 200 || response.status === 201) {
        toast.success(response.data.message || "Account created successfully!");
        router.push("/login");
      } else {
        toast.error(response.data.message || "Failed to create an account. Please try again.");
      }
    } catch (error: any) {
      console.error("Error details:", error);
  
      if (error.response) {
        // Show error message from API
        toast.error(error.response.data.message || "Failed to sign up. Please try again.");
      } else if (error.request) {
        toast.error("No response received. Check your network or API server.");
      } else {
        toast.error("Something went wrong: " + error.message);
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




