import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building, GraduationCap, FlaskConical, BookOpen, Dumbbell, Music, ArrowRight } from "lucide-react";

const facilities = [
  {
    title: "School Facilities Overview",
    href: "/facilities/overview",
    icon: Building,
    description: "Comprehensive overview of all our facilities",
  },
  {
    title: "Campus Infrastructure",
    href: "/facilities/infrastructure",
    icon: Building,
    description: "Modern infrastructure designed for learning",
  },
  {
    title: "Classrooms",
    href: "/facilities/classrooms",
    icon: GraduationCap,
    description: "Spacious, well-equipped learning spaces",
  },
  {
    title: "Labs",
    href: "/facilities/labs",
    icon: FlaskConical,
    description: "State-of-the-art science and computer laboratories",
  },
  {
    title: "Libraries",
    href: "/facilities/libraries",
    icon: BookOpen,
    description: "Extensive collections and quiet study areas",
  },
  {
    title: "Sports Facilities",
    href: "/facilities/sports",
    icon: Dumbbell,
    description: "Comprehensive sports and recreation facilities",
  },
  {
    title: "Extracurricular Facilities",
    href: "/facilities/extracurricular",
    icon: Music,
    description: "Spaces for arts, music, and various activities",
  },
];

export default function FacilitiesPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            School Facilities
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our facilities are designed to support comprehensive learning, from academic excellence
            to physical development and creative expression.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            const images = [
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
              "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
              "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
              "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80",
              "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80",
              "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
              "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
            ];
            return (
              <Card key={facility.title} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative h-48 w-full">
                  <SafeImage
                    src={images[index % images.length]}
                    alt={facility.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <Icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>{facility.title}</CardTitle>
                  <CardDescription>{facility.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={facility.href}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

