"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // ✅ Get user session from NextAuth
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <span className="text-2xl font-bold text-blue-600 hover:text-blue-400 transition-colors cursor-pointer">
                WanderWorld
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link href="/">
              <span className="hover:text-blue-500 text-blue-800 transition-colors cursor-pointer">
                Home
              </span>
            </Link>
            <Link href="/destinations">
              <span className="hover:text-blue-500 text-blue-800 transition-colors cursor-pointer">
                Destinations
              </span>
            </Link>
            <Link href="#about">
              <span className="hover:text-blue-500 text-blue-800 transition-colors cursor-pointer">
                About
              </span>
            </Link>
            <Link href="#contact">
              <span className="hover:text-blue-500 text-blue-800 transition-colors cursor-pointer">
                Contact
              </span>
            </Link>

            {!isLoggedIn ? (
              <>
                <Link href="/login">
                  <span className="px-4 py-2 bg-blue-500 text-blue-800 text-white rounded-md hover:bg-blue-400 transition-colors cursor-pointer">
                    Login
                  </span>
                </Link>
                <Link href="/register">
                  <span className="px-4 py-2 border  border-blue-500 text-blue-800 rounded-md hover:bg-blue-50 transition-colors cursor-pointer">
                    Register
                  </span>
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-blue-800 rounded-md hover:bg-blue-400 transition-colors"
                >
                  <span>{session.user.name || "User"}</span>
                  <svg
                    className={`w-4 h-4 transform transition-transform ${
                      userMenuOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 z-20">
                    <Link href="/add-blog">
                      <span className="block px-4 py-2 text-blue-800 hover:bg-gray-100 transition-colors cursor-pointer">
                        Add Blog
                      </span>
                    </Link>
                    <Link href="/manage-blogs">
                      <span className="block px-4 py-2 text-blue-800 hover:bg-gray-100 transition-colors cursor-pointer">
                        Manage Blogs
                      </span>
                    </Link>
                    <span
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="block px-4 py-2 text-blue-800 hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      Logout
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-blue-800 hover:text-blue-500 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <Link href="/">
            <span className="block text-blue-800 px-6 py-3 hover:bg-gray-100 transition-colors cursor-pointer">
              Home
            </span>
          </Link>
          <Link href="/destinations">
            <span className="block text-blue-800 px-6 py-3 hover:bg-gray-100 transition-colors cursor-pointer">
              Destinations
            </span>
          </Link>
          <Link href="#about">
            <span className="block text-blue-800 px-6 py-3 hover:bg-gray-100 transition-colors cursor-pointer">
              About
            </span>
          </Link>
          <Link href="#contact">
            <span className="block text-blue-800 px-6 py-3 hover:bg-gray-100 transition-colors cursor-pointer">
              Contact
            </span>
          </Link>

          {!isLoggedIn && (
            <>
              <Link href="/login">
                <span className="block  px-6 py-3 bg-blue-500 text-blue-800 rounded-md mx-4 my-2 text-center hover:bg-blue-400 transition-colors cursor-pointer">
                  Login
                </span>
              </Link>
              <Link href="/register">
                <span className="block px-6 py-3 border border-blue-500 text-blue-800 rounded-md mx-4 my-2 text-center hover:bg-blue-50 transition-colors cursor-pointer">
                  Register
                </span>
              </Link>
            </>
          )}

          {isLoggedIn && (
            <span
              onClick={() => signOut({ callbackUrl: "/" })}
              className="block px-6 py-3 bg-red-500 text-blue-800 rounded-md mx-4 my-2 text-center hover:bg-red-600 transition-colors cursor-pointer"
            >
              Logout
            </span>
          )}
        </div>
      )}
    </nav>
  );
}
