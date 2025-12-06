import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function GovernancePage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Advisory Council / Governance</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6" />
              Governance Structure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              The Trojan International School Advisory Council brings together experienced educators,
              community leaders, and experts in various fields to guide our institution towards
              continued excellence and growth.
            </p>
            <p className="text-gray-700 mb-4">
              Our governance structure ensures accountability, transparency, and strategic direction
              for all aspects of school operations, from academic programs to facilities management.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Council Members</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Our Advisory Council consists of distinguished individuals who bring diverse expertise
              and perspectives to support our mission. Their guidance helps us maintain the highest
              standards of educational excellence while adapting to the evolving needs of our students
              and communities.
            </p>
            <p className="text-gray-600 text-sm">
              Detailed information about council members and their roles will be available soon.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

