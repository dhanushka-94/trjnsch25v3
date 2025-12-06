import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OurStoryPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Our Story</h1>
        
        <div className="prose prose-lg max-w-none">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>The Beginning</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Trojan International School was founded in 1998 by Mrs. Dilrukshi Herath, an AMI (Association
                Montessori Internationale) Holder with a vision to provide quality education that combines
                international standards with local values.
              </p>
              <p className="text-gray-700 mb-4">
                With 26 years of experience in developing educational excellence, Mrs. Herath established
                the school with a commitment to nurturing well-rounded individuals who are prepared for
                both local and global challenges.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Our Journey</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                From humble beginnings in Mawanella, Trojan International School has grown to become a
                network of branches across Sri Lanka, each maintaining the same high standards of education
                and commitment to student success.
              </p>
              <p className="text-gray-700 mb-4">
                Our expansion reflects our dedication to making quality education accessible to more
                communities while preserving the personalized attention and care that defines the Trojan
                experience.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Today & Tomorrow</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Today, Trojan International School continues to evolve, integrating modern teaching
                methodologies, technology, and innovative programs while staying true to our foundational
                principles of excellence, integrity, and student-centered learning.
              </p>
              <p className="text-gray-700">
                We remain committed to preparing our students not just for academic success, but for
                meaningful contributions to society and the global community.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

