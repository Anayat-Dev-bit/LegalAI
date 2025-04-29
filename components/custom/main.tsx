






"use client";

import { motion } from "framer-motion";
import { Sidebar } from "./sidebar";
import Link from "next/link";
import { Button } from "../ui/button";
import Image from "next/image";
import { FaFileContract, FaLightbulb, FaBalanceScale, FaRocket } from "react-icons/fa";
import { FiZap, FiShield, FiClock } from "react-icons/fi";
import imageUrl from "../../public/images/legal-icon .png"
export function Main() {
  const features = [
    {
      id: 1,
      icon: <FaFileContract className="text-purple-500 text-2xl" />,
      title: "Document Generation",
      description: "Create legally binding contracts in minutes",
      example: "Draft a rental agreement for my apartment"
    },
    {
      id: 2,
      icon: <FaLightbulb className="text-yellow-500 text-2xl" />,
      title: "Legal Guidance",
      description: "Get expert-level legal advice instantly",
      example: "Explain the legal steps to start an LLC"
    },
    {
      id: 3,
      icon: <FaBalanceScale className="text-blue-500 text-2xl" />,
      title: "Rights Clarification",
      description: "Understand your legal rights and obligations",
      example: "What are my rights as a tenant?"
    },
    // {
    //   id: 4,
    //   icon: <FiZap className="text-green-500 text-2xl" />,
    //   title: "Quick Analysis",
    //   description: "Review documents with AI-powered insights",
    //   example: "Analyze this employment contract"
    // },
    // {
    //   id: 5,
    //   icon: <FiShield className="text-red-500 text-2xl" />,
    //   title: "Compliance Check",
    //   description: "Ensure your documents meet legal standards",
    //   example: "Check this NDA for compliance"
    // },
    // {
    //   id: 6,
    //   icon: <FiClock className="text-indigo-500 text-2xl" />,
    //   title: "24/7 Availability",
    //   description: "Get legal help anytime, anywhere",
    //   example: "Need urgent contract review at midnight?"
    // }
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex-col overflow-hidden">
        <div className="flex flex-1 h-[calc(100vh-64px)]  mt-14">         <Sidebar />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex flex-col items-center p-6 md:p-12 ml-0 md:ml-64"
        >
          {/* Hero Section */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-6"          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block mb-4" 
            >
              <Image
                src={imageUrl}
                height={60}
                width={60}
                alt="legal logo"
                className="drop-shadow-lg"
              />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300 mb-2">              Welcome to Legal AI
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Your AI-powered legal assistant for smarter, faster legal solutions
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
 className="flex flex-col sm:flex-row justify-center gap-3 mb-8"            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link href="/legalchat">
              <Button className="px-8 py-6 text-lg font-semibold rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
                <FaRocket className="text-lg" />
                Legal AI Chat
              </Button>
            </Link>
            <Link href="/generatedocuments">
              <Button className="px-8 py-6 text-lg font-semibold rounded-xl bg-gradient-to-r from-indigo-600 to-purple-500 hover:from-indigo-700 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
                <FaFileContract className="text-lg" />
                Generate Documents
              </Button>
            </Link>
          </motion.div>

          {/* Features Grid */}
          <div className="w-full max-w-6xl">
            <motion.h2 
              className="text-2xl md:text-3xl font-semibold text-center mb-8 text-gray-800 dark:text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Transform Your Legal Workflow
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="relative group"
                >
 <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>                  <div className="relative h-full bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="flex items-center mb-4">
                      <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {feature.description}
                    </p>
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
                      <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                        "Try: {feature.example}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer 
        className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm md:ml-64 border-t border-gray-200 dark:border-gray-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        © {new Date().getFullYear()} Datalytics AI. All rights reserved.
      </motion.footer>
    </div>
  );
}