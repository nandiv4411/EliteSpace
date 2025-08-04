"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square, ArrowRight, CheckCircle, Users, Award, TrendingUp } from "lucide-react"
import LeadForm from "@/components/lead-form"

const services = [
  {
    title: "Property Consultation",
    description: "Expert guidance to help you make informed real estate decisions",
    features: ["Market Analysis", "Property Valuation", "Investment Advice", "Legal Guidance"],
  },
  {
    title: "Exclusive Listings",
    description: "Access to premium properties not available on public platforms",
    features: ["Pre-launch Projects", "Luxury Properties", "Commercial Spaces", "Investment Opportunities"],
  },
  {
    title: "Project Collaborations",
    description: "Partner with us for large-scale real estate developments",
    features: ["Joint Ventures", "Development Projects", "Land Acquisition", "Project Management"],
  },
]

const featuredProjects = [
  {
    id: 1,
    title: "Luxury Villa Complex",
    location: "Beverly Hills, CA",
    priceRange: "$2.5M - $4.2M",
    type: "Residential",
    bedrooms: "4-6",
    bathrooms: "3-5",
    area: "3,500-5,200 sq ft",
    image: "/placeholder.svg?height=300&width=400",
    status: "Available",
    features: ["Private Pool", "Garden", "Smart Home", "Security System"],
  },
  {
    id: 2,
    title: "Modern Apartment Tower",
    location: "Downtown Manhattan, NY",
    priceRange: "$800K - $1.8M",
    type: "Residential",
    bedrooms: "1-3",
    bathrooms: "1-2",
    area: "650-1,400 sq ft",
    image: "/placeholder.svg?height=300&width=400",
    status: "Pre-Launch",
    features: ["City Views", "Gym", "Rooftop Terrace", "Concierge"],
  },
  {
    id: 3,
    title: "Commercial Office Space",
    location: "Business District, TX",
    priceRange: "$1.2M - $3.5M",
    type: "Commercial",
    bedrooms: "N/A",
    bathrooms: "2-4",
    area: "2,000-8,000 sq ft",
    image: "/placeholder.svg?height=300&width=400",
    status: "Available",
    features: ["Parking", "Conference Rooms", "High-Speed Internet", "Security"],
  },
  {
    id: 4,
    title: "Waterfront Condos",
    location: "Miami Beach, FL",
    priceRange: "$1.5M - $2.8M",
    type: "Residential",
    bedrooms: "2-4",
    bathrooms: "2-3",
    area: "1,200-2,500 sq ft",
    image: "/placeholder.svg?height=300&width=400",
    status: "Selling Fast",
    features: ["Ocean View", "Beach Access", "Spa", "Marina"],
  },
]

const stats = [
  { number: "200+", label: "Properties Sold", icon: Award },
  { number: "$50M+", label: "Total Sales Value", icon: TrendingUp },
  { number: "150+", label: "Happy Families", icon: Users },
  { number: "98%", label: "Client Satisfaction", icon: CheckCircle },
]

export default function RealEstatePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-gray-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Find Your Perfect <span className="text-blue-600">Property</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                From luxury homes to commercial spaces, we help you discover, evaluate, and secure the ideal property
                for your needs and budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8 py-3">
                  Browse Properties
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                  Schedule Consultation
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
                alt="Luxury Real Estate"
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
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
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
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Real Estate Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive real estate solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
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

      {/* Featured Projects Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600">Discover our handpicked selection of premium properties</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-64 object-cover"
                    />
                    <Badge
                      className={`absolute top-4 right-4 ${
                        project.status === "Available"
                          ? "bg-green-500"
                          : project.status === "Pre-Launch"
                            ? "bg-blue-500"
                            : "bg-orange-500"
                      }`}
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                        <div className="flex items-center text-gray-600 mb-2">
                          <MapPin className="w-4 h-4 mr-1" />
                          {project.location}
                        </div>
                      </div>
                      <Badge variant="outline">{project.type}</Badge>
                    </div>

                    <div className="text-2xl font-bold text-blue-600 mb-4">{project.priceRange}</div>

                    {project.bedrooms !== "N/A" && (
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <Bed className="w-4 h-4 mr-1" />
                          {project.bedrooms} Bed
                        </div>
                        <div className="flex items-center">
                          <Bath className="w-4 h-4 mr-1" />
                          {project.bathrooms} Bath
                        </div>
                        <div className="flex items-center">
                          <Square className="w-4 h-4 mr-1" />
                          {project.area}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    <Button className="w-full">
                      View Details
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready to Find Your Dream Property?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Let our real estate experts help you navigate the market and find the perfect property that matches your
                needs and budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                  Schedule Property Tour
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  Get Market Analysis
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
                title="Agent Onboarding Request"
                description="Connect with our real estate experts for personalized assistance"
                service="Real Estate"
                className="bg-white"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
