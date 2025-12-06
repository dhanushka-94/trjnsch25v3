import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DirectorsMessagePage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Director's Message</h1>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Leadership Vision</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              At Trojan International School, we are committed to providing an educational experience
              that prepares students for success in an ever-changing world. Our leadership team works
              tirelessly to ensure that every decision we make serves the best interests of our students
              and their families.
            </p>
            <p className="text-gray-700 mb-4">
              We believe in fostering a culture of continuous improvement, innovation, and excellence.
              Our curriculum is regularly reviewed and updated to reflect the latest educational research
              and global best practices, while maintaining our core values and commitment to holistic
              development.
            </p>
            <p className="text-gray-700 mb-4">
              Our dedicated faculty members are not just teachers—they are mentors, guides, and
              partners in your child's educational journey. We invest in their professional development
              to ensure they have the tools and knowledge to inspire and support every student.
            </p>
            <p className="text-gray-700 mb-4">
              As we look to the future, we remain committed to our mission of excellence, integrity,
              and student-centered learning. We are excited about the opportunities ahead and grateful
              for the trust that families place in us.
            </p>
            <p className="text-gray-700">
              Together, we are building a brighter future, one student at a time.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

