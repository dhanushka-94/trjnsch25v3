import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Globe, GraduationCap, ArrowRight } from "lucide-react";

const curriculumSections = [
  {
    title: "Overview",
    href: "/curriculum/overview",
    icon: BookOpen,
    description: "Comprehensive overview of our curriculum structure",
  },
  {
    title: "National Curriculum",
    href: "/curriculum/national",
    icon: BookOpen,
    description: "Sri Lankan national curriculum programs",
  },
  {
    title: "International Curriculum",
    href: "/curriculum/international",
    icon: Globe,
    description: "International programs and certifications",
  },
  {
    title: "Global Foundation Programme",
    href: "/curriculum/foundation",
    icon: Globe,
    description: "Foundation programs for global opportunities",
  },
  {
    title: "Primary School",
    href: "/curriculum/primary",
    icon: GraduationCap,
    description: "Early years and primary education programs",
  },
  {
    title: "Middle School",
    href: "/curriculum/middle",
    icon: GraduationCap,
    description: "Middle school curriculum and programs",
  },
  {
    title: "Upper School",
    href: "/curriculum/upper",
    icon: GraduationCap,
    description: "Advanced programs and preparation for higher education",
  },
];

export default function CurriculumPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Curriculum
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive curriculum combines national and international standards to provide
            students with a well-rounded education that prepares them for success in an increasingly
            globalized world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curriculumSections.map((section, index) => {
            const Icon = section.icon;
            const images = [
              "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
              "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
              "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80",
              "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
              "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
              "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80",
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
            ];
            return (
              <Card key={section.title} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative h-48 w-full">
                  <SafeImage
                    src={images[index % images.length]}
                    alt={section.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <Icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={section.href}>
                      Explore <ArrowRight className="ml-2 h-4 w-4" />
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

