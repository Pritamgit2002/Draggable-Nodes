"use client";

import React from "react";
import { signIn } from "next-auth/react";
import {
  FaChartBar,
  FaArrowRight,
  FaTh,
  FaBolt,
  FaSlidersH,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function Dashboard() {
  const handleLogin = async () => {
    await signIn("google", { callbackUrl: "/flow-diagram" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <FaChartBar className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Flow Builder
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="text-center">
          {/* Hero Section */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
              Build Beautiful
              <span className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Flow Diagrams
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Create interactive flow diagrams with ease. Connect nodes,
              customize your workflows, and visualize complex processes in an
              intuitive way.
            </p>
          </div>

          {/* CTA Button */}
          <div className="mb-16 sm:mb-20">
            <button
              onClick={handleLogin}
              className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <FcGoogle className="w-5 h-5 mr-3" />
              Sign in with Google
              <FaArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
            {/* Feature 1 */}
            <div className="group p-6 sm:p-8 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaTh className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Drag & Drop
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Intuitive drag-and-drop interface for creating and connecting
                nodes effortlessly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-6 sm:p-8 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaBolt className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Real-time Editing
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Make changes in real-time with instant visual feedback and
                smooth animations.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-6 sm:p-8 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 md:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaSlidersH className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Customizable
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Fully customizable nodes, edges, and styling to match your brand
                and workflow needs.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-4 sm:px-6 lg:px-8 py-8 mt-16 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-600 dark:text-gray-400">
          <p>
            © 2025 Flow Builder. Built with Next.js and React Flow. by{" "}
            <a
              href="https://github.com/pritamgit2002"
              className="text-blue-500 hover:text-blue-600"
            >
              Pritam Gain
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
