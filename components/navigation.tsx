"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Mail } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/real-estate", label: "Real Estate" },
    { href: "/financial-services", label: "Financial Services" },
    { href: "/interior-design", label: "Interior Design" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative">
              {/* Circular maze-like design */}
              <div className="w-12 h-12 relative">
                <div className="absolute inset-0 border-2 border-amber-500 rounded-full"></div>
                <div className="absolute inset-1 border border-amber-400 rounded-full"></div>
                <div className="absolute inset-2 border border-amber-300 rounded-full"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-amber-600">E</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 tracking-wide">ELITE SPACES</span>
              <span className="text-xs text-amber-600 font-medium">Luxury Living Starts Here</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center space-x-4 ml-8 pl-8 border-l border-gray-200">
              <a href="tel:+1234567890" className="text-gray-600 hover:text-amber-600">
                <Phone className="w-4 h-4" />
              </a>
              <a href="mailto:info@elitespaces.com" className="text-gray-600 hover:text-amber-600">
                <Mail className="w-4 h-4" />
              </a>
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">
                Get Started
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="px-4 py-2 border-t border-gray-200 mt-4 pt-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <a href="tel:+1234567890" className="text-gray-600 hover:text-amber-600">
                      <Phone className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@elitespaces.com" className="text-gray-600 hover:text-amber-600">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                  <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">Get Started</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
