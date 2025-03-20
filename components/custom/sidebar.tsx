"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle sidebar on small screens
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // Close sidebar on small screens when clicking outside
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
    {/* Sidebar Toggle Button (only visible when sidebar is closed) */}
    {!isOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded-full md:hidden"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      )}
    <div className={`fixed inset-y-0 left-0 bg-gray-800 text-white w-64 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-200 ease-in-out z-50`}>
      <div className="flex items-center p-4 mb-4">
           <Image
                    src="/images/legal-icon.png"
                    height={40}
                    width={40}
                    alt="legal logo"
                  />
        <div className="text-xl font-bold mt-3">Legal AI</div>
        <button onClick={toggleSidebar} className="md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <nav className="mt-4">
      <Link href="/" passHref>
  <div className="block px-4 py-2 hover:bg-gray-700">Dashboard</div>
</Link>

        {/* <Link href="/" className="block px-4 py-2 hover:bg-gray-700">Dashboard</Link> */}
        <Link href="/pricing" className="block px-4 py-2 hover:bg-gray-700">Pricing</Link>
        <Link href="/chat-history" className="block px-4 py-2 hover:bg-gray-700">Chat History</Link>
        <button className="block w-full text-left px-4 py-2 hover:bg-gray-700" onClick={() => alert("Sign out clicked")}>Sign Out</button>
      </nav>
    </div>
    </>
  );
}