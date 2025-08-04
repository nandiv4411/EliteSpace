"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Home,
  DollarSign,
  Palette,
  Phone,
  Mail,
  MessageCircle,
  Crown,
  Star,
  CheckCircle,
  Award,
  Users,
  ArrowRight,
  Menu,
  X,
  Building,
  PaintBucket,
  Search,
  TrendingUp,
  Shield,
  Eye,
  Sofa,
  Wrench,
  CreditCard,
  PieChart,
  Globe,
} from "lucide-react"

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      const form = e.target as HTMLFormElement
      form.reset()
    }, 3000)
  }

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img src="/images/elite-spaces-logo.jpg" alt="Elite Spaces Logo" className="h-16 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("why-choose-us")}
                className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Get Started
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-amber-100 py-4"
            >
              <div className="space-y-2">
                {["services", "about", "why-choose-us", "contact"].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors capitalize"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {section.replace("-", " ")}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="pt-20 pb-20 lg:pb-32 bg-gradient-to-br from-amber-50 via-white to-gray-50 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center justify-center lg:justify-start mb-6"
              >
                <Crown className="w-8 h-8 text-amber-600 mr-3" />
                <span className="text-amber-600 font-semibold text-lg" style={{ fontFamily: "serif" }}>
                  Luxury Living Starts Here
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Transform Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-600">
                  Vision
                </span>{" "}
                Into Reality
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                style={{ fontFamily: "serif" }}
              >
                Premier provider of Real Estate Services, Interior Solutions, and Financial Services. We deliver
                exceptional value through innovative solutions and expert advice.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  onClick={() => scrollToSection("contact")}
                  className="text-lg px-8 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white shadow-xl"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection("services")}
                  className="text-lg px-8 py-4 border-2 border-amber-600 text-amber-700 hover:bg-amber-50"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Explore Services
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-amber-100 to-gray-100 p-8 shadow-2xl">
                <img
                  src="/placeholder.svg?height=600&width=600&text=Luxury+Property+Interior"
                  alt="Luxury Property Interior"
                  className="rounded-2xl w-full h-full object-cover shadow-xl"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-full flex items-center justify-center shadow-xl"
              >
                <Crown className="w-10 h-10 text-white" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Happy Clients", icon: Users },
              { number: "100+", label: "Projects Completed", icon: Award },
              { number: "15+", label: "Years Experience", icon: Star },
              { number: "98%", label: "Client Satisfaction", icon: CheckCircle },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300"
                >
                  <stat.icon className="w-10 h-10 text-amber-700" />
                </motion.div>
                <div
                  className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-2"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium" style={{ fontFamily: "serif" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: "serif" }}>
              End-to-end services that ensure a smooth and successful journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Real Estate Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 shadow-lg">
                <CardContent className="p-8">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300"
                  >
                    <Home className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3
                    className="text-2xl font-bold text-gray-900 mb-4"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Real Estate Services
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: "serif" }}>
                    Whether you are looking to buy, sell, lease, or invest in real estate, Elite Spaces has the
                    expertise to guide you every step of the way.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Building className="w-5 h-5 text-blue-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Property Buying & Selling
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Expert advice, market analysis, and negotiation to ensure you get the best deal.
                      </p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Property Investment
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Strategic investment guidance to help you build a profitable property portfolio.
                      </p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Search className="w-5 h-5 text-blue-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Market Research
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        In-depth research and trend analysis to help clients make informed decisions.
                      </p>
                    </div>
                  </div>

                  <div className="aspect-video bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
                    <img
                      src="/placeholder.svg?height=200&width=300&text=Real+Estate+Properties"
                      alt="Real Estate Properties"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  <Button
                    onClick={() => scrollToSection("contact")}
                    className="w-full border-2 border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white transition-all duration-300 bg-transparent"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Interior Solutions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 shadow-lg">
                <CardContent className="p-8">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300"
                  >
                    <Palette className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3
                    className="text-2xl font-bold text-gray-900 mb-4"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Interior Solutions
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: "serif" }}>
                    Elite Spaces brings creativity, function, and design together. Our interior solutions are customized
                    to fit your needs, taste, and budget.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <PaintBucket className="w-5 h-5 text-purple-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Interior Design
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Tailored design solutions for residential and commercial spaces.
                      </p>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Eye className="w-5 h-5 text-purple-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          3D Visualization
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Cutting-edge technology to help you envision your space before it's built.
                      </p>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Sofa className="w-5 h-5 text-purple-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Furniture & Decor
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Curated selection of premium furnishings, lighting, and accessories.
                      </p>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Wrench className="w-5 h-5 text-purple-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Turnkey Solutions
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Complete interior design and execution, from concept to completion.
                      </p>
                    </div>
                  </div>

                  <div className="aspect-video bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
                    <img
                      src="/placeholder.svg?height=200&width=300&text=Interior+Design+Showcase"
                      alt="Interior Design Showcase"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  <Button
                    onClick={() => scrollToSection("contact")}
                    className="w-full border-2 border-purple-600 text-purple-700 hover:bg-purple-600 hover:text-white transition-all duration-300 bg-transparent"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Financial Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 shadow-lg">
                <CardContent className="p-8">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300"
                  >
                    <DollarSign className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3
                    className="text-2xl font-bold text-gray-900 mb-4"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Financial Services
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: "serif" }}>
                    Navigating the financial aspects of real estate and personal planning can be complex. We offer
                    comprehensive financial services to help you achieve your goals.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <CreditCard className="w-5 h-5 text-green-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Mortgage Advisory
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Expert advice on securing home loans and mortgage solutions.
                      </p>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <PieChart className="w-5 h-5 text-green-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Investment Planning
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Tailored financial plans to help you maximize returns from real estate investments.
                      </p>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Shield className="w-5 h-5 text-green-600 mr-2" />
                        <h4 className="font-semibold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          Insurance Advisory
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "serif" }}>
                        Protection plans for both your property and investment portfolio.
                      </p>
                    </div>
                  </div>

                  <div className="aspect-video bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
                    <img
                      src="/placeholder.svg?height=200&width=300&text=Financial+Planning"
                      alt="Financial Planning"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  <Button
                    onClick={() => scrollToSection("contact")}
                    className="w-full border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white transition-all duration-300 bg-transparent"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                About Elite Spaces
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: "serif" }}>
                Welcome to Elite Spaces, where we transform your vision into reality. As a premier provider of Real
                Estate Services, Interior Solutions, and Financial Services, we aim to provide a seamless and integrated
                experience for our customers.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: "serif" }}>
                Our mission is to deliver exceptional value through innovative solutions, expert advice, and a deep
                understanding of your unique needs.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed" style={{ fontFamily: "serif" }}>
                With a team of dedicated professionals who excel in their respective fields, we offer end-to-end
                services that ensure a smooth and successful journey whether you're purchasing, selling, or leasing
                properties, designing your dream interiors, or managing your financial plans.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 bg-amber-50 rounded-xl cursor-pointer"
                >
                  <div
                    className="text-3xl font-bold text-amber-600 mb-2"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    500+
                  </div>
                  <div className="text-gray-600" style={{ fontFamily: "serif" }}>
                    Happy Clients
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 bg-gray-50 rounded-xl cursor-pointer"
                >
                  <div
                    className="text-3xl font-bold text-gray-700 mb-2"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    15+
                  </div>
                  <div className="text-gray-600" style={{ fontFamily: "serif" }}>
                    Years Experience
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="aspect-square bg-gradient-to-br from-amber-100 to-gray-100 rounded-2xl p-8 shadow-2xl">
                <img
                  src="/placeholder.svg?height=600&width=600&text=Elite+Spaces+Team"
                  alt="Elite Spaces Team"
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="py-20 bg-gradient-to-br from-amber-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Why Choose Elite Spaces?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: "serif" }}>
              Discover what makes us the preferred choice for discerning clients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Expertise Across Multiple Domains",
                description:
                  "Our team combines years of experience in real estate, interior design, and finance to offer a holistic approach to your needs.",
                gradient: "from-blue-500 to-blue-600",
              },
              {
                icon: Users,
                title: "Tailored Solutions",
                description:
                  "Every client is unique, and we take the time to understand your needs, ensuring personalized solutions that align with your goals.",
                gradient: "from-purple-500 to-purple-600",
              },
              {
                icon: Star,
                title: "Commitment to Quality",
                description:
                  "We pride ourselves on delivering the highest quality services, whether it's in designing your dream home or helping you navigate property investment.",
                gradient: "from-amber-500 to-yellow-600",
              },
              {
                icon: CheckCircle,
                title: "Customer-Centric Approach",
                description:
                  "At Elite Spaces, your satisfaction is our priority. We build lasting relationships through open communication and transparency.",
                gradient: "from-green-500 to-green-600",
              },
              {
                icon: Crown,
                title: "End-to-End Service",
                description:
                  "From finding the perfect property to securing financing, designing interiors, and offering financial advice, we cover all aspects under one roof.",
                gradient: "from-red-500 to-red-600",
              },
              {
                icon: Globe,
                title: "Innovation & Technology",
                description:
                  "We embrace new ideas and cutting-edge technology to offer fresh, creative solutions that exceed expectations.",
                gradient: "from-indigo-500 to-indigo-600",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mx-auto mb-6 transition-all duration-300`}
                    >
                      <feature.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <h3
                      className="text-xl font-bold text-gray-900 mb-4"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed" style={{ fontFamily: "serif" }}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-xl border-0 bg-gradient-to-br from-amber-50 to-yellow-50">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center mr-4">
                      <Eye className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      Our Vision
                    </h3>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: "serif" }}>
                    To be the trusted partner for individuals and businesses looking for innovative, efficient, and
                    integrated solutions in real estate, interior design, and financial planning.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-xl border-0 bg-gradient-to-br from-gray-50 to-blue-50">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-600 to-gray-800 rounded-xl flex items-center justify-center mr-4">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      Our Values
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Integrity",
                        description: "We maintain transparency and honesty in all our dealings.",
                      },
                      {
                        title: "Excellence",
                        description:
                          "We strive for excellence in everything we do, ensuring the best possible outcomes for our clients.",
                      },
                      {
                        title: "Innovation",
                        description:
                          "We embrace new ideas and cutting-edge technology to offer fresh, creative solutions.",
                      },
                      {
                        title: "Customer First",
                        description:
                          "We believe in building long-term relationships based on trust, mutual respect, and exceptional service.",
                      },
                    ].map((value, index) => (
                      <div key={value.title} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <h4
                            className="font-semibold text-gray-900 mb-1"
                            style={{ fontFamily: "Montserrat, sans-serif" }}
                          >
                            {value.title}
                          </h4>
                          <p className="text-gray-600 text-sm" style={{ fontFamily: "serif" }}>
                            {value.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-amber-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <Crown className="w-8 h-8 text-amber-400 mr-3" />
                <span className="text-amber-400 font-semibold text-lg" style={{ fontFamily: "serif" }}>
                  Get In Touch
                </span>
              </div>
              <h2
                className="text-4xl lg:text-5xl font-bold text-white mb-6"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Ready to Transform Your Vision?
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed" style={{ fontFamily: "serif" }}>
                Feel free to get in touch with us for a personalized consultation or more information about any of our
                services. Let our experts guide you through your real estate, interior design, and financial journey.
              </p>

              {/* Contact Info */}
              <div className="space-y-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center text-gray-300 p-4 bg-white/10 rounded-lg backdrop-blur-sm"
                >
                  <Phone className="w-6 h-6 text-amber-400 mr-4" />
                  <div>
                    <div className="font-semibold" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      Call Us
                    </div>
                    <div style={{ fontFamily: "serif" }}>+91 9920834679</div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center text-gray-300 p-4 bg-white/10 rounded-lg backdrop-blur-sm"
                >
                  <Globe className="w-6 h-6 text-amber-400 mr-4" />
                  <div>
                    <div className="font-semibold" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      Visit Website
                    </div>
                    <div style={{ fontFamily: "serif" }}>www.myelitespaces.com</div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center text-gray-300 p-4 bg-white/10 rounded-lg backdrop-blur-sm"
                >
                  <Mail className="w-6 h-6 text-amber-400 mr-4" />
                  <div>
                    <div className="font-semibold" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      Email Us
                    </div>
                    <div style={{ fontFamily: "serif" }}>info@myelitespaces.com</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Contact Form */}
              {isSubmitted ? (
                <Card className="border-0 shadow-2xl">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <Crown className="w-10 h-10 text-amber-700" />
                    </motion.div>
                    <h3
                      className="text-2xl font-bold text-gray-900 mb-3"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      Thank You!
                    </h3>
                    <p className="text-gray-600 text-lg" style={{ fontFamily: "serif" }}>
                      Our team will contact you within 24 hours to discuss your requirements.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-0 shadow-2xl">
                  <CardContent className="p-8">
                    <h3
                      className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      <Crown className="w-6 h-6 text-amber-600 mr-2" />
                      Get Personalized Consultation
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="firstName"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                            style={{ fontFamily: "Montserrat, sans-serif" }}
                          >
                            First Name *
                          </label>
                          <Input
                            id="firstName"
                            name="firstName"
                            required
                            className="border-2 border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="lastName"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                            style={{ fontFamily: "Montserrat, sans-serif" }}
                          >
                            Last Name *
                          </label>
                          <Input
                            id="lastName"
                            name="lastName"
                            required
                            className="border-2 border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          className="border-2 border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          Phone Number *
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          className="border-2 border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="service"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          Service Interest
                        </label>
                        <select
                          id="service"
                          name="service"
                          className="w-full border-2 border-gray-200 focus:border-amber-500 focus:ring-amber-500 rounded-md px-3 py-2"
                        >
                          <option value="">Select a service</option>
                          <option value="real-estate">Real Estate Services</option>
                          <option value="interior-solutions">Interior Solutions</option>
                          <option value="financial-services">Financial Services</option>
                          <option value="all-services">All Services</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          Tell us about your requirements
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          rows={4}
                          placeholder="Describe your project, budget, timeline, or any specific requirements..."
                          className="border-2 border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full py-4 text-lg bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white shadow-lg"
                        disabled={isSubmitting}
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {isSubmitting ? "Submitting..." : "Request Consultation"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <img src="/images/elite-spaces-logo.jpg" alt="Elite Spaces Logo" className="h-12 w-auto" />
            </div>
            <p className="text-gray-400 text-sm mb-6" style={{ fontFamily: "serif" }}>
              © 2024 Elite Spaces. All rights reserved. | Transforming visions into reality.
            </p>
            <div className="flex justify-center space-x-6">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="tel:+919920834679"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <Phone className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://www.myelitespaces.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <Globe className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://wa.me/919920834679"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/919920834679"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 z-50"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.a>
    </div>
  )
}
