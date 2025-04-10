

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true); // Default open on large screens

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // Close sidebar when clicking outside (small screens behavior remains unchanged)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (window.innerWidth <= 768 && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      {/* Sidebar Toggle Button - Visible when sidebar is closed */}
      {!isOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded-full"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 bg-gray-800 text-white w-64 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-200 ease-in-out z-50`}
      >
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center">
            <Image src="/images/legal-white.png" height={100} width={100} alt="legal logo" />
            {/* <div className="text-xl font-bold ml-2">Legal AI</div> */}
          </div>
          {/* Cross Button to Close Sidebar */}
          <button onClick={toggleSidebar} className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4">
          <Link href="/" passHref>
            <div className="block px-4 py-2 hover:bg-gray-700">Dashboard</div>
          </Link>
          <Link href="/pricing" className="block px-4 py-2 hover:bg-gray-700">
            Pricing
          </Link>
          <Link href="/chat-history" className="block px-4 py-2 hover:bg-gray-700">
            Chat History
          </Link>
          <button
            className="block w-full text-left px-4 py-2 hover:bg-gray-700"
            onClick={() => alert("Sign out clicked")}
          >
            Sign Out
          </button>
        </nav>
      </div>
    </>
  );
}
