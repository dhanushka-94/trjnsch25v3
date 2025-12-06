import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Introduction</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Trojan International School is committed to protecting the privacy and personal
              information of our students, families, staff, and website visitors. This Privacy
              Policy outlines how we collect, use, and safeguard your information.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Information We Collect</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">We may collect the following types of information:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Personal identification information (name, email, phone number)</li>
              <li>Student academic records and information</li>
              <li>Contact information for parents and guardians</li>
              <li>Website usage data and analytics</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>How We Use Your Information</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">We use collected information for:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Providing educational services and support</li>
              <li>Communicating with students and families</li>
              <li>Processing admissions and enrollment</li>
              <li>Improving our services and website</li>
              <li>Compliance with legal and regulatory requirements</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Data Protection</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              We implement appropriate technical and organizational measures to protect your
              personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              If you have questions about this Privacy Policy or our data practices, please contact
              us at info@trojaninternational.lk or call 077 186 8683.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

