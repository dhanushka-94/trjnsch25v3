import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, Heart } from "lucide-react";

export default function MissionVisionPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
          Mission, Vision & Core Values
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <Target className="h-10 w-10 text-primary mb-4" />
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                To provide exceptional education that nurtures the intellectual, emotional, social,
                and ethical development of every student, preparing them to excel academically and
                contribute meaningfully to society.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Eye className="h-10 w-10 text-primary mb-4" />
              <CardTitle className="text-2xl">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                To be a leading educational institution recognized for excellence, innovation, and
                the holistic development of students who are prepared to thrive in a globalized world
                while maintaining strong connections to their cultural heritage.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <Heart className="h-10 w-10 text-primary mb-4" />
            <CardTitle className="text-2xl">Core Values</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Excellence</h3>
                <p className="text-gray-700">
                  We strive for the highest standards in all aspects of education and school operations.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Integrity</h3>
                <p className="text-gray-700">
                  We conduct ourselves with honesty, transparency, and ethical principles in all our actions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Respect</h3>
                <p className="text-gray-700">
                  We value and honor the dignity, diversity, and unique contributions of every individual.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Innovation</h3>
                <p className="text-gray-700">
                  We embrace new ideas, technologies, and methodologies to enhance learning and growth.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Community</h3>
                <p className="text-gray-700">
                  We foster a sense of belonging, collaboration, and mutual support among students, families, and staff.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

