import Link from "next/link"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              {/* Logo */}
              <div className="relative">
                <div className="w-10 h-10 relative">
                  <div className="absolute inset-0 border-2 border-amber-400 rounded-full"></div>
                  <div className="absolute inset-1 border border-amber-300 rounded-full"></div>
                  <div className="absolute inset-2 border border-amber-200 rounded-full"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-amber-400">E</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white tracking-wide">ELITE SPACES</span>
                <span className="text-xs text-amber-400 font-medium">Luxury Living Starts Here</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Your trusted partner for Real Estate, Financial Services, and Interior Design. We help you Find. Finance.
              Furnish your dream space with unparalleled luxury and sophistication.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-amber-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="text-gray-300">info@elitespaces.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span className="text-gray-300">123 Business District, City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-400">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/real-estate" className="text-gray-300 hover:text-amber-400 transition-colors">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link href="/financial-services" className="text-gray-300 hover:text-amber-400 transition-colors">
                  Financial Services
                </Link>
              </li>
              <li>
                <Link href="/interior-design" className="text-gray-300 hover:text-amber-400 transition-colors">
                  Interior Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-400">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-amber-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-amber-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-amber-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-amber-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 EliteSpaces. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm">Follow us:</span>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/1234567890"
        className="fixed bottom-6 right-6 bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full shadow-lg transition-colors duration-200 z-40"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  )
}
