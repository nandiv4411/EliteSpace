"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Crown } from "lucide-react"

interface LeadFormProps {
  title: string
  description?: string
  service: string
  className?: string
}

export default function LeadForm({ title, description, service, className = "" }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      const form = e.target as HTMLFormElement
      form.reset()
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={className}>
        <Card className="border-0 shadow-2xl">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Crown className="w-10 h-10 text-amber-700" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Thank You!</h3>
            <p className="text-gray-600 text-lg">Our elite team will contact you within 24 hours.</p>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <Card className={`border-0 shadow-2xl ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
          <Crown className="w-6 h-6 text-amber-600 mr-2" />
          {title}
        </CardTitle>
        {description && <p className="text-gray-600 mt-2">{description}</p>}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="hidden" name="service" value={service} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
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
              <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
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
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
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
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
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
            <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
              How can we assist you?
            </label>
            <Textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us about your luxury requirements..."
              className="border-2 border-gray-200 focus:border-amber-500 focus:ring-amber-500"
            />
          </div>

          <Button
            type="submit"
            className="w-full py-4 text-lg bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white shadow-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Request Elite Service"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
