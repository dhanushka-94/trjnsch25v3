import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export default function LeafSchoolsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Leaf Schools (Pre-Primary)</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6" />
              Early Years Education
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Our Leaf Schools provide specialized pre-primary education designed to nurture
              young minds during their most formative years. These dedicated facilities offer
              age-appropriate programs that focus on holistic development, creativity, and
              foundational learning.
            </p>
            <p className="text-gray-700">
              Each Leaf School maintains the same high standards of care and education that
              define Trojan International School, ensuring a smooth transition to primary
              education.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Programs Offered</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-700">
              <li>• Play-based learning activities</li>
              <li>• Early literacy and numeracy development</li>
              <li>• Social and emotional development</li>
              <li>• Creative arts and expression</li>
              <li>• Physical development and motor skills</li>
              <li>• Preparation for primary school</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

