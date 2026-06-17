import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Image src="/logo.png" alt="CYSCOM Logo" width={40} height={40} className="object-contain" />
              <span className="font-bold text-xl tracking-wider text-white">CYSCOM <span className="text-cyan-500">VITC</span></span>
            </Link>
          </div>

          {/* Center Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-300 hover:text-cyan-400 font-medium transition-colors">
              Home
            </Link>
            <Link href="/#about" className="text-gray-300 hover:text-cyan-400 font-medium transition-colors">
              About
            </Link>
            <Link href="/#contact" className="text-gray-300 hover:text-cyan-400 font-medium transition-colors">
              Contact
            </Link>
          </div>

          {/* Right Register Button */}
          <div className="flex items-center">
            <Link href="/register" className="btn-primary text-sm px-6 py-2">
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
