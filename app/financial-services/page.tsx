"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Home, Building, TrendingUp, Shield, CheckCircle, Users, Award, DollarSign } from "lucide-react"
import LeadForm from "@/components/lead-form"

const services = [
  {
    icon: Home,
    title: "Home Loans",
    description: "Competitive rates and flexible terms for your dream home",
    features: ["Low Interest Rates", "Quick Approval", "Flexible Repayment", "Minimal Documentation"],
    rates: "Starting from 8.5% p.a.",
  },
  {
    icon: Shield,
    title: "Insurance Services",
    description: "Comprehensive coverage for life, health, and property",
    features: ["Life Insurance", "Health Insurance", "Property Insurance", "Business Insurance"],
    rates: "Customized Plans",
  },
  {
    icon: Building,
    title: "Business Loans",
    description: "Fuel your business growth with our tailored loan solutions",
    features: ["Working Capital", "Equipment Finance", "Business Expansion", "Startup Funding"],
    rates: "Starting from 10.5% p.a.",
  },
  {
    icon: DollarSign,
    title: "Personal Loans",
    description: "Quick and hassle-free personal loans for your needs",
    features: ["Instant Approval", "No Collateral", "Flexible Tenure", "Competitive Rates"],
    rates: "Starting from 11.5% p.a.",
  },
  {
    icon: TrendingUp,
    title: "Investment Planning",
    description: "Build wealth with our expert investment advisory services",
    features: ["Mutual Funds", "Stock Market", "Fixed Deposits", "Retirement Planning"],
    rates: "Advisory Services",
  },
  {
    icon: Shield,
    title: "Wealth Management",
    description: "Comprehensive wealth management for high-net-worth individuals",
    features: ["Portfolio Management", "Tax Planning", "Estate Planning", "Risk Assessment"],
    rates: "Premium Services",
  },
]

const partners = [
  { name: "State Bank of India", logo: "/placeholder.svg?height=60&width=120" },
  { name: "HDFC Bank", logo: "/placeholder.svg?height=60&width=120" },
  { name: "ICICI Bank", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Axis Bank", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Bajaj Finserv", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Tata Capital", logo: "/placeholder.svg?height=60&width=120" },
]

const stats = [
  { number: "₹100Cr+", label: "Loans Disbursed", icon: DollarSign },
  { number: "500+", label: "Happy Clients", icon: Users },
  { number: "15+", label: "Banking Partners", icon: Building },
  { number: "99%", label: "Approval Rate", icon: Award },
]

const loanTypes = [
  {
    type: "Home Loan",
    amount: "₹25L - ₹5Cr",
    rate: "8.5% - 9.5%",
    tenure: "Up to 30 years",
    processing: "0.5% - 1%",
  },
  {
    type: "Business Loan",
    amount: "₹1L - ₹50L",
    rate: "10.5% - 15%",
    tenure: "Up to 5 years",
    processing: "1% - 2%",
  },
  {
    type: "Personal Loan",
    amount: "₹50K - ₹25L",
    rate: "11.5% - 18%",
    tenure: "Up to 7 years",
    processing: "1% - 3%",
  },
  {
    type: "Car Loan",
    amount: "₹1L - ₹1Cr",
    rate: "8.5% - 12%",
    tenure: "Up to 7 years",
    processing: "0.5% - 1.5%",
  },
]

export default function FinancialServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-blue-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Secure Your <span className="text-green-600">Financial Future</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                From home loans to investment planning, we provide comprehensive financial solutions with competitive
                rates and expert guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8 py-3 bg-green-600 hover:bg-green-700">
                  Apply for Loan
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                  Get Free Consultation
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
                alt="Financial Services"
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
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">{stat.number}</div>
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
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Financial Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive financial solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Badge className="mb-4 bg-green-100 text-green-800">{service.rates}</Badge>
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

      {/* Loan Comparison Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Loan Options & Rates</h2>
            <p className="text-xl text-gray-600">Compare our competitive loan offerings</p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-sm border border-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Loan Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Amount Range</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Interest Rate</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tenure</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Processing Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loanTypes.map((loan, index) => (
                  <motion.tr
                    key={loan.type}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{loan.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{loan.amount}</td>
                    <td className="px-6 py-4 text-sm text-green-600 font-medium">{loan.rate}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{loan.tenure}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{loan.processing}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Banking Partners</h2>
            <p className="text-xl text-gray-600">Trusted partnerships with leading financial institutions</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  className="max-h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Need Financial Assistance?</h2>
              <p className="text-xl text-green-100 mb-8">
                Our financial experts are ready to help you find the best loan options and investment strategies
                tailored to your goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                  Apply Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-green-600 bg-transparent"
                >
                  Calculate EMI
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
                title="Request a Callback"
                description="Get personalized financial advice from our experts"
                service="Financial Services"
                className="bg-white"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
