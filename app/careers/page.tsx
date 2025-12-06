import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, FileText, ArrowRight } from "lucide-react";

export default function CareersPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Careers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our team of dedicated educators and professionals committed to excellence in education.
          </p>
        </div>

        {/* Company Culture */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Users className="h-6 w-6" />
              Our Culture
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              At Trojan International School, we believe that our greatest asset is our people.
              We foster a collaborative, supportive environment where educators can grow professionally
              and make a meaningful impact on students' lives.
            </p>
            <p className="text-gray-700 mb-4">
              We value innovation, dedication, and a commitment to educational excellence. Our team
              members enjoy opportunities for professional development, competitive compensation, and
              the satisfaction of contributing to the success of our students.
            </p>
            <p className="text-gray-700">
              If you share our passion for education and are looking for a rewarding career, we
              encourage you to explore our current opportunities.
            </p>
          </CardContent>
        </Card>

        {/* Job Listings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Briefcase className="h-6 w-6" />
              Current Vacancies
            </CardTitle>
            <CardDescription>
              We are always looking for talented individuals to join our team
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-4">
                <h3 className="font-semibold text-lg mb-2">Teaching Positions</h3>
                <p className="text-gray-700 mb-2">
                  We are seeking qualified teachers across various subjects and grade levels.
                </p>
                <p className="text-sm text-gray-600">
                  Requirements: Relevant degree, teaching certification, passion for education
                </p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h3 className="font-semibold text-lg mb-2">Administrative Positions</h3>
                <p className="text-gray-700 mb-2">
                  Opportunities in administration, student services, and support roles.
                </p>
                <p className="text-sm text-gray-600">
                  Requirements: Relevant experience, strong organizational skills
                </p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h3 className="font-semibold text-lg mb-2">Support Staff</h3>
                <p className="text-gray-700 mb-2">
                  Positions in maintenance, security, and other support functions.
                </p>
                <p className="text-sm text-gray-600">
                  Requirements: Relevant skills and experience
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Application Process */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <FileText className="h-6 w-6" />
              How to Apply
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              To apply for a position, please send your CV and cover letter to our administration
              office. You can also contact us directly to inquire about current openings.
            </p>
            <div className="space-y-2 mb-6">
              <p className="text-gray-700">
                <strong>Email:</strong> careers@trojaninternational.lk
              </p>
              <p className="text-gray-700">
                <strong>Phone:</strong> 077 186 8683
              </p>
            </div>
            <Button asChild>
              <Link href="/contact">
                Contact Us <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

