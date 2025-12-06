import { notFound } from "next/navigation";
import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Users, Award } from "lucide-react";

const branchData: Record<string, any> = {
  nugegoda: {
    name: "Nugegoda Branch",
    principal: "Principal's Name",
    address: "Nugegoda, Sri Lanka",
    phone: "Contact Number",
    email: "nugegoda@trojaninternational.lk",
  },
  wattala: {
    name: "Wattala Branch",
    principal: "Principal's Name",
    address: "Wattala, Sri Lanka",
    phone: "Contact Number",
    email: "wattala@trojaninternational.lk",
  },
  panadura: {
    name: "Panadura Branch",
    principal: "Principal's Name",
    address: "Panadura, Sri Lanka",
    phone: "Contact Number",
    email: "panadura@trojaninternational.lk",
  },
  ratnapura: {
    name: "Ratnapura Branch",
    principal: "Principal's Name",
    address: "Ratnapura, Sri Lanka",
    phone: "Contact Number",
    email: "ratnapura@trojaninternational.lk",
  },
  gampaha: {
    name: "Gampaha Branch",
    principal: "Principal's Name",
    address: "Gampaha, Sri Lanka",
    phone: "Contact Number",
    email: "gampaha@trojaninternational.lk",
  },
  kurunegala: {
    name: "Kurunegala Branch",
    principal: "Principal's Name",
    address: "Kurunegala, Sri Lanka",
    phone: "Contact Number",
    email: "kurunegala@trojaninternational.lk",
  },
  kandana: {
    name: "Kandana Branch",
    principal: "Principal's Name",
    address: "Kandana, Sri Lanka",
    phone: "Contact Number",
    email: "kandana@trojaninternational.lk",
  },
  anuradhapura: {
    name: "Anuradhapura Branch",
    principal: "Principal's Name",
    address: "Anuradhapura, Sri Lanka",
    phone: "Contact Number",
    email: "anuradhapura@trojaninternational.lk",
  },
  avissawella: {
    name: "Avissawella Branch",
    principal: "Principal's Name",
    address: "Avissawella, Sri Lanka",
    phone: "Contact Number",
    email: "avissawella@trojaninternational.lk",
  },
};

export default function BranchPage({ params }: { params: { slug: string } }) {
  const branch = branchData[params.slug];

  if (!branch) {
    notFound();
  }

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="relative h-64 md:h-96 w-full mb-8 rounded-lg overflow-hidden">
          <SafeImage
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&q=80"
            alt={branch.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <h1 className="text-4xl md:text-5xl font-bold">{branch.name}</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 text-gray-500" />
                <span className="text-gray-700">{branch.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">{branch.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <a href={`mailto:${branch.email}`} className="text-primary hover:underline">
                  {branch.email}
                </a>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Leadership
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                <strong>Principal:</strong> {branch.principal}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Branch Introduction</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Our {branch.name} branch continues the Trojan International School tradition of
              excellence in education. We are committed to providing a nurturing environment
              where students can thrive academically, socially, and personally.
            </p>
            <p className="text-gray-700">
              This branch offers comprehensive educational programs from early years through
              advanced levels, maintaining the same high standards that define Trojan International
              School across all our locations.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Facilities</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Our branch features modern classrooms, well-equipped laboratories, comprehensive
              libraries, sports facilities, and spaces for extracurricular activities. We are
              committed to providing an environment that supports all aspects of student development.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Our students consistently achieve excellent results in both national and international
              examinations. We celebrate their achievements and are proud of their continued success
              in higher education and beyond.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

