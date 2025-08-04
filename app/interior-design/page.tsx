"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ChevronLeft,
  ChevronRight,
  Palette,
  Home,
  Lightbulb,
  Sofa,
  CheckCircle,
  Users,
  Award,
  Star,
} from "lucide-react"
import LeadForm from "@/components/lead-form"

const services = [
  {
    icon: Home,
    title: "Complete Home Design",
    description: "End-to-end interior design solutions for your entire home",
    features: ["Space Planning", "3D Visualization", "Material Selection", "Project Management"],
    price: "Starting from ₹1,500/sq ft",
  },
  {
    icon: Palette,
    title: "Room Makeovers",
    description: "Transform individual rooms with our specialized design services",
    features: ["Living Room", "Bedroom", "Kitchen", "Bathroom"],
    price: "Starting from ₹50,000",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description: "Create the perfect ambiance with our lighting solutions",
    features: ["Ambient Lighting", "Task Lighting", "Accent Lighting", "Smart Controls"],
    price: "Starting from ₹25,000",
  },
  {
    icon: Sofa,
    title: "Furniture & Decor",
    description: "Curated furniture and decor pieces to complete your space",
    features: ["Custom Furniture", "Decor Selection", "Art & Accessories", "Installation"],
    price: "Custom Pricing",
  },
]

const roomStyles = [
  {
    name: "Modern Kitchen",
    description: "Sleek and functional kitchen design with contemporary elements",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Modular Cabinets", "Quartz Countertops", "Smart Appliances", "LED Lighting"],
  },
  {
    name: "Luxury Living Room",
    description: "Elegant living space with premium materials and sophisticated design",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Premium Upholstery", "Designer Lighting", "Marble Accents", "Custom Built-ins"],
  },
  {
    name: "Traditional Pooja Room",
    description: "Sacred space designed with traditional elements and spiritual ambiance",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Wooden Temple", "Brass Accessories", "Marble Flooring", "Ambient Lighting"],
  },
  {
    name: "Contemporary Bedroom",
    description: "Peaceful retreat with modern comfort and stylish aesthetics",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Platform Bed", "Walk-in Closet", "Accent Wall", "Smart Controls"],
  },
  {
    name: "Designer False Ceiling",
    description: "Architectural ceiling designs that add drama and functionality",
    image: "/placeholder.svg?height=400&width=600",
    features: ["LED Integration", "Geometric Patterns", "Sound Insulation", "Climate Control"],
  },
  {
    name: "Home Office",
    description: "Productive workspace designed for comfort and efficiency",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Ergonomic Design", "Built-in Storage", "Task Lighting", "Cable Management"],
  },
]

const stats = [
  { number: "300+", label: "Projects Completed", icon: Award },
  { number: "250+", label: "Happy Clients", icon: Users },
  { number: "4.9/5", label: "Average Rating", icon: Star },
  { number: "15+", label: "Design Awards", icon: CheckCircle },
]

export default function InteriorDesignPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % roomStyles.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + roomStyles.length) % roomStyles.length)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Transform Your <span className="text-purple-600">Space</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Create beautiful, functional spaces that reflect your personality and lifestyle. From concept to
                completion, we bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8 py-3 bg-purple-600 hover:bg-purple-700">
                  View Portfolio
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                  Book Consultation
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="Interior Design Showcase"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-purple-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Design Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive interior design solutions for every space and budget
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Badge className="mb-4 bg-purple-100 text-purple-800">{service.price}</Badge>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Styles Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Design Showcase</h2>
            <p className="text-xl text-gray-600">Explore our diverse portfolio of stunning interior designs</p>
          </motion.div>

          {/* Carousel */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {roomStyles.map((room, index) => (
                  <div key={room.name} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div className="order-2 lg:order-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">{room.name}</h3>
                        <p className="text-gray-600 mb-6">{room.description}</p>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          {room.features.map((feature) => (
                            <div key={feature} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="w-4 h-4 text-purple-500 mr-2" />
                              {feature}
                            </div>
                          ))}
                        </div>
                        <Button className="bg-purple-600 hover:bg-purple-700">Get Similar Design</Button>
                      </div>
                      <div className="order-1 lg:order-2">
                        <img
                          src={room.image || "/placeholder.svg"}
                          alt={room.name}
                          className="w-full h-96 object-cover rounded-xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {roomStyles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentSlide ? "bg-purple-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Design Process</h2>
            <p className="text-xl text-gray-600">From concept to completion in 4 simple steps</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your needs, style preferences, and budget",
              },
              { step: "02", title: "Design", description: "3D visualization and detailed design planning" },
              { step: "03", title: "Execution", description: "Professional installation and project management" },
              { step: "04", title: "Completion", description: "Final styling and handover of your dream space" },
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready to Transform Your Space?</h2>
              <p className="text-xl text-purple-100 mb-8">
                Let our expert designers create a space that perfectly reflects your style and meets your needs. Book a
                consultation today and take the first step towards your dream interior.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                  View Portfolio
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-purple-600 bg-transparent"
                >
                  Get Free Quote
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <LeadForm
                title="Book a Consultation"
                description="Get personalized design advice from our experts"
                service="Interior Design"
                className="bg-white"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
