import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, FileText, ArrowRight, GraduationCap } from "lucide-react";

export default function AdmissionsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="relative h-64 md:h-96 w-full mb-12 rounded-lg overflow-hidden">
          <SafeImage
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80"
            alt="Admissions"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Admissions
            </h1>
            <p className="text-xl max-w-3xl">
              Join the Trojan International School community and give your child the gift of
              quality education that prepares them for success.
            </p>
          </div>
        </div>

        {/* Why Choose Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <GraduationCap className="h-6 w-6" />
              Why Choose Trojan International School?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">26+ years of educational excellence</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Comprehensive national and international curricula</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Experienced and dedicated faculty</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Modern facilities and resources</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Holistic approach to education</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Strong track record of student success</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Admission Requirements */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Admission Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Age Requirements</h3>
                <p className="text-gray-700">
                  Students must meet the age requirements for their respective grade levels as per
                  the Ministry of Education guidelines.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Academic Records</h3>
                <p className="text-gray-700">
                  Previous school records and transcripts are required for admission consideration.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Assessment</h3>
                <p className="text-gray-700">
                  Students may be required to complete an assessment to determine appropriate
                  grade placement.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Admission Process */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Admission Process & Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4 list-decimal list-inside">
              <li className="text-gray-700">
                <strong>Inquiry:</strong> Contact our admissions office or visit our website to
                express your interest.
              </li>
              <li className="text-gray-700">
                <strong>Application:</strong> Complete and submit the admission application form
                along with required documents.
              </li>
              <li className="text-gray-700">
                <strong>Assessment:</strong> Schedule and complete any required assessments or
                interviews.
              </li>
              <li className="text-gray-700">
                <strong>Review:</strong> Our admissions committee reviews your application.
              </li>
              <li className="text-gray-700">
                <strong>Decision:</strong> Receive notification of admission decision.
              </li>
              <li className="text-gray-700">
                <strong>Enrollment:</strong> Complete enrollment procedures and fee payment.
              </li>
            </ol>
          </CardContent>
        </Card>

        {/* Required Documents */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Required Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Completed application form</span>
              </li>
              <li className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Birth certificate</span>
              </li>
              <li className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Previous school records/transcripts</span>
              </li>
              <li className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Medical records and vaccination certificates</span>
              </li>
              <li className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Passport-sized photographs</span>
              </li>
              <li className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Parent/guardian identification documents</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-2xl">Ready to Apply?</CardTitle>
            <CardDescription className="text-blue-100">
              Start your application process today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-blue-50">
              <Link href="/contact">
                Apply for Admissions <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

