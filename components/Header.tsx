"use client";

import Link from "next/link";
import { Calculator, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Calculator size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              ToolNest
            </h1>

            <p className="text-sm text-gray-500">
              Free Online Calculators
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden gap-10 lg:flex">

          <Link href="/">Home</Link>

          <Link href="/calculators">
            All Calculators
          </Link>

          <Link href="#">
            Categories
          </Link>

          <Link href="#">
            Popular
          </Link>

          <Link href="/blog">
            Blog
          </Link>

          <Link href="/about">
            About
          </Link>

        </nav>

        {/* Buttons */}
        <div className="hidden items-center gap-4 lg:flex">

          <button className="rounded-xl border px-5 py-2 font-medium hover:bg-gray-50">
            Login
          </button>

          <button className="rounded-xl bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700">
            Explore
          </button>

        </div>

        {/* Mobile */}
        <button className="lg:hidden">
          <Menu />
        </button>

      </div>
    </header>
  );
}