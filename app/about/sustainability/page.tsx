import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, FileText } from "lucide-react";

export default function SustainabilityPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          Sustainability & Policies
        </h1>
        
        <Card className="mb-8">
          <CardHeader>
            <Leaf className="h-10 w-10 text-primary mb-4" />
            <CardTitle className="text-2xl">Our Commitment to Sustainability</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              At Trojan International School, we recognize our responsibility to protect the environment
              and promote sustainable practices. Our commitment to sustainability is integrated into
              our operations, curriculum, and school culture.
            </p>
            <p className="text-gray-700 mb-4">
              We implement eco-friendly practices in our facilities, encourage environmental awareness
              through our programs, and teach students about their role as stewards of the planet.
            </p>
            <p className="text-gray-700">
              Our sustainability initiatives include waste reduction, energy conservation, green
              building practices, and environmental education programs that empower students to
              make a positive impact.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <FileText className="h-10 w-10 text-primary mb-4" />
            <CardTitle className="text-2xl">Institutional Policies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Academic Policies</h3>
                <p className="text-gray-700">
                  Our academic policies ensure fair assessment, academic integrity, and support for
                  diverse learning needs.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Student Welfare Policies</h3>
                <p className="text-gray-700">
                  We maintain comprehensive policies to ensure the safety, well-being, and positive
                  development of all students.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Code of Conduct</h3>
                <p className="text-gray-700">
                  Our code of conduct promotes respect, responsibility, and ethical behavior among
                  all members of our school community.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Privacy & Data Protection</h3>
                <p className="text-gray-700">
                  We are committed to protecting the privacy and personal information of our students,
                  families, and staff in accordance with applicable regulations.
                </p>
              </div>
            </div>
            <p className="text-gray-600 text-sm mt-6">
              Detailed policy documents are available upon request. Please contact the administration
              for more information.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

