import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 gradient-primary rounded-full"></div>
              <span className="font-bold text-lg">Veltrex</span>
            </div>
            <p className="text-gray-400 text-sm">Premium used OEM automotive parts and components for mechanics and auto shops nationwide.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Inventory</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/used-engines" className="hover:text-primary transition">Used Engines</Link></li>
              <li><Link href="/used-transmissions" className="hover:text-primary transition">Used Transmissions</Link></li>
              <li><Link href="/by-make-model" className="hover:text-primary transition">By Make/Model</Link></li>
              <li><Link href="/by-engine-type" className="hover:text-primary transition">By Engine Type</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/about" className="hover:text-primary transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition">Contact</Link></li>
              <li><Link href="/resources" className="hover:text-primary transition">Resources</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/privacy" className="hover:text-primary transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition">Terms of Service</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-primary transition">Shipping Policy</Link></li>
              <li><Link href="/return-policy" className="hover:text-primary transition">Return Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <p className="text-gray-400 text-sm">&copy; 2024 Veltrex Automotive Solutions. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-primary transition">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-primary transition">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-primary transition">Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
