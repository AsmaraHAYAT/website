// File: src/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Logo or site name */}
        <div className="text-lg font-semibold mb-4 md:mb-0">
          <Link href="/">MyPortfolio</Link>
        </div>

        {/* Navigation links */}
        <div className="flex space-x-4 mb-4 md:mb-0">
          <Link href="/" className="hover:text-gray-400 transition">Home</Link>
          <Link href="/about" className="hover:text-gray-400 transition">About</Link>
          <Link href="/projects" className="hover:text-gray-400 transition">Projects</Link>
          <Link href="/contact" className="hover:text-gray-400 transition">Contact</Link>
        </div>

        {/* Social icons */}
        <div className="flex space-x-4">
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
            GitHub
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
            LinkedIn
          </a>
          <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
            Twitter
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        &copy; {year} MyPortfolio. All rights reserved.
      </div>
    </footer>
  );
}
