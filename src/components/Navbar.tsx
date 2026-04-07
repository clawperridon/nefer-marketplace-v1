"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-primary text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-serif text-2xl tracking-wider">NEFER</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/marketplace" className="hover:text-accent transition-colors">
              Marketplace
            </Link>
            <Link href="/brands" className="hover:text-accent transition-colors">
              Brands
            </Link>
            <Link href="/community" className="hover:text-accent transition-colors">
              Community
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="hover:text-accent transition-colors">
              Sign In
            </Link>
            <Link
              href="/register"
              className="bg-accent text-primary px-4 py-2 rounded hover:bg-accent-light transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4">
              <Link href="/marketplace" className="hover:text-accent transition-colors">
                Marketplace
              </Link>
              <Link href="/brands" className="hover:text-accent transition-colors">
                Brands
              </Link>
              <Link href="/community" className="hover:text-accent transition-colors">
                Community
              </Link>
              <Link href="/login" className="hover:text-accent transition-colors">
                Sign In
              </Link>
              <Link
                href="/register"
                className="bg-accent text-primary px-4 py-2 rounded hover:bg-accent-light transition-colors inline-block w-fit"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
