import { Card, CardContent } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms & Conditions</h1>
          <p className="text-gray-600">Last updated: January 2024</p>
        </div>

        <Card>
          <CardContent className="p-8 prose prose-gray max-w-none">
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing and using our services, you accept and agree to be bound by the terms and provision of this
              agreement.
            </p>

            <h2>Services</h2>
            <p>
              EliteSpaces provides real estate, financial services, and interior design solutions. All services are
              subject to availability and our professional standards.
            </p>

            <h2>User Responsibilities</h2>
            <p>
              Users are responsible for providing accurate information and complying with all applicable laws and
              regulations when using our services.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              EliteSpaces shall not be liable for any indirect, incidental, special, consequential, or punitive damages
              resulting from your use of our services.
            </p>

            <h2>Modifications</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting
              on our website.
            </p>

            <h2>Contact Information</h2>
            <p>
              For questions about these Terms & Conditions, contact us at legal@elitespaces.com or call +1 (555)
              123-4567.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
