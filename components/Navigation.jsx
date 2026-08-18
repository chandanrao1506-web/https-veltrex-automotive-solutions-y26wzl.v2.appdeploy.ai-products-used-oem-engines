import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='48' height='48'%3E%3Cg fill='%23117a4a'%3E%3Cpath d='M100 40c11.05 0 20-8.95 20-20s-8.95-20-20-20-20 8.95-20 20 8.95 20 20 20z'/%3E%3Cpath d='M100 50c-27.61 0-50 22.39-50 50s22.39 50 50 50 50-22.39 50-50-22.39-50-50-50zm0 90c-22.09 0-40-17.91-40-40s17.91-40 40-40 40 17.91 40 40-17.91 40-40 40z'/%3E%3Cpath d='M70 80h60v10H70zm0 30h60v10H70z'/%3E%3C/g%3E%3C/svg%3E" 
              alt="Veltrex Logo"
              className="w-12 h-12"
            />
            <div>
              <div className="text-xl font-bold text-gray-900">Veltrex</div>
              <div className="text-xs text-gray-600">Automotive Solutions</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex gap-8 items-center">
            <Link href="/" className="text-gray-700 hover:text-green-700 transition font-medium">Home</Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-green-700 transition font-medium">Inventory</button>
              <div className="absolute left-0 mt-0 w-56 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 transition pointer-events-none group-hover:pointer-events-auto">
                <Link href="/used-engines" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-t-lg transition">Used Engines</Link>
                <Link href="/used-transmissions" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition">Used Transmissions</Link>
                <Link href="/by-make-model" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition">By Make/Model</Link>
                <Link href="/by-engine-type" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition">By Engine Type</Link>
                <Link href="/engine-components" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition">Engine Components</Link>
                <Link href="/transmission-parts" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-b-lg transition">Transmission Parts</Link>
              </div>
            </div>
            <Link href="/about" className="text-gray-700 hover:text-green-700 transition font-medium">About</Link>
            <Link href="/resources" className="text-gray-700 hover:text-green-700 transition font-medium">Resources</Link>
            <Link href="/faq" className="text-gray-700 hover:text-green-700 transition font-medium">FAQ</Link>
            <Link href="/contact" className="bg-green-700 text-white font-bold px-6 py-2 rounded-lg hover:bg-green-800 transition">Get Quote</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t">
            <Link href="/" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">Home</Link>
            <Link href="/used-engines" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">Used Engines</Link>
            <Link href="/used-transmissions" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">Used Transmissions</Link>
            <Link href="/by-make-model" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">By Make/Model</Link>
            <Link href="/by-engine-type" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">By Engine Type</Link>
            <Link href="/engine-components" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">Engine Components</Link>
            <Link href="/transmission-parts" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">Transmission Parts</Link>
            <Link href="/about" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">About</Link>
            <Link href="/resources" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">Resources</Link>
            <Link href="/faq" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">FAQ</Link>
            <Link href="/contact" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700">Contact</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
