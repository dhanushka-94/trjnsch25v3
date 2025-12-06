import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FoundersMessagePage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Founder's Message</h1>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Mrs. Dilrukshi Herath</CardTitle>
            <p className="text-gray-600">AMI Holder | Founder & Directress</p>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              Welcome to Trojan International School. It is with great pride and joy that I share
              our story with you.
            </p>
            <p className="text-gray-700 mb-4">
              When I founded this institution in 1998, my vision was simple yet profound: to create
              an educational environment where every child could discover their potential, develop
              their talents, and grow into confident, capable individuals ready to make a positive
              impact on the world.
            </p>
            <p className="text-gray-700 mb-4">
              As an AMI Holder with over 26 years of experience in education, I have witnessed
              firsthand the transformative power of quality education. At Trojan International School,
              we believe that education is not just about academic achievement, but about nurturing
              the whole child—intellectually, emotionally, socially, and ethically.
            </p>
            <p className="text-gray-700 mb-4">
              Our commitment to excellence is reflected in every aspect of our school—from our
              carefully designed curriculum that combines national and international standards, to
              our dedicated faculty who go above and beyond to support each student's journey.
            </p>
            <p className="text-gray-700 mb-4">
              We are proud of our growth from a single branch to a network of schools across Sri Lanka,
              but what makes me most proud is the community we have built—a community of learners,
              educators, and families united by a shared commitment to educational excellence.
            </p>
            <p className="text-gray-700">
              Thank you for considering Trojan International School. I invite you to join us in this
              journey of discovery, growth, and excellence.
            </p>
            <p className="text-gray-700 mt-6 font-semibold">
              With warm regards,<br />
              Mrs. Dilrukshi Herath<br />
              Founder & Directress
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

