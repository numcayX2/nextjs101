import Link from "next/link";

function Navbar() {
  return (
    <nav className="flex items-center gap-6 p-4 bg-gray-100 border-b border-gray-300">
          <Link
            href="/"
            className="text-gray-800 hover:text-blue-600 font-medium transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-gray-800 hover:text-blue-600 font-medium transition-colors duration-200"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-gray-800 hover:text-blue-600 font-medium transition-colors duration-200"
          >
            Contact
          </Link>
          <Link
            href="/member"
            className="text-gray-800 hover:text-blue-600 font-medium transition-colors duration-200"
          >
            Members
          </Link>
        </nav>
  );
}

export default Navbar;