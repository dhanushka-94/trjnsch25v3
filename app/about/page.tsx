import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Users, Target, Heart, Leaf } from "lucide-react";

const aboutSections = [
  {
    title: "Our Story",
    href: "/about/our-story",
    icon: BookOpen,
    description: "Discover the history and journey of Trojan International School",
  },
  {
    title: "Founder's Message",
    href: "/about/founders-message",
    icon: Heart,
    description: "A message from our founder, Mrs. Dilrukshi Herath",
  },
  {
    title: "Director's Message",
    href: "/about/directors-message",
    icon: Users,
    description: "Leadership vision and commitment to excellence",
  },
  {
    title: "Advisory Council / Governance",
    href: "/about/governance",
    icon: Users,
    description: "Our governance structure and advisory board",
  },
  {
    title: "Mission, Vision & Core Values",
    href: "/about/mission-vision",
    icon: Target,
    description: "Our guiding principles and educational philosophy",
  },
  {
    title: "The Lyceumer Concept",
    href: "/about/lyceumer-concept",
    icon: BookOpen,
    description: "Understanding our unique school identity and philosophy",
  },
  {
    title: "Sustainability & Policies",
    href: "/about/sustainability",
    icon: Leaf,
    description: "Our commitment to sustainability and institutional policies",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="relative h-64 md:h-96 w-full mb-8 rounded-lg overflow-hidden">
            <SafeImage
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&q=80"
              alt="Trojan International School"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                About Trojan International School
              </h1>
              <p className="text-xl max-w-3xl mx-auto">
                Trojan International School was founded by Mrs. Dilrukshi Herath, an AMI Holder
                with 26 years of experience in developing quality education.
              </p>
            </div>
          </div>
        </div>

        {/* About Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {aboutSections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={section.href}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Facts */}
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Quick Facts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">Founded</h3>
                <p className="text-gray-600">1998</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Founder</h3>
                <p className="text-gray-600">Mrs. Dilrukshi Herath (AMI Holder)</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Experience</h3>
                <p className="text-gray-600">26+ Years in Education</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Location</h3>
                <p className="text-gray-600">328/3, Ma-Oya Garden, Colombo Road, Mawanella, Sri Lanka</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

