import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const branches = [
  { name: "Nugegoda", href: "/branches/nugegoda" },
  { name: "Wattala", href: "/branches/wattala" },
  { name: "Panadura", href: "/branches/panadura" },
  { name: "Ratnapura", href: "/branches/ratnapura" },
  { name: "Gampaha", href: "/branches/gampaha" },
  { name: "Kurunegala", href: "/branches/kurunegala" },
  { name: "Kandana", href: "/branches/kandana" },
  { name: "Anuradhapura", href: "/branches/anuradhapura" },
  { name: "Avissawella", href: "/branches/avissawella" },
  { name: "Other Branches", href: "/branches/other" },
  { name: "Leaf Schools (Pre-Primary)", href: "/branches/leaf-schools" },
];

export default function BranchesPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Branches
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trojan International School has expanded across Sri Lanka, bringing quality education
            to communities nationwide. Each branch maintains our high standards while serving
            the unique needs of its local community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch, index) => {
            const images = [
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
              "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
              "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
              "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80",
              "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80",
              "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
              "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
              "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80",
              "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
              "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80",
              "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
            ];
            return (
              <Card key={branch.name} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative h-48 w-full">
                  <SafeImage
                    src={images[index % images.length]}
                    alt={branch.name}
                    fill
                    className="object-cover"
                  />
                </div>
              <CardHeader>
                <MapPin className="h-10 w-10 text-primary mb-4" />
                <CardTitle>{branch.name}</CardTitle>
                <CardDescription>
                  Learn more about our {branch.name.toLowerCase()} branch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href={branch.href}>
                    Visit Branch <ArrowRight className="ml-2 h-4 w-4" />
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

