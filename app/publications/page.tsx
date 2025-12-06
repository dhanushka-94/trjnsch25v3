import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, FileText, Calendar, ArrowRight } from "lucide-react";

const publications = [
  {
    title: "Magazines: Blossoms",
    href: "/publications/blossoms",
    icon: BookOpen,
    description: "Our student magazine featuring creative works and school life",
  },
  {
    title: "Magazines: Saroja",
    href: "/publications/saroja",
    icon: BookOpen,
    description: "Annual publication showcasing achievements and stories",
  },
  {
    title: "Newsletters",
    href: "/publications/newsletters",
    icon: FileText,
    description: "Regular newsletters with updates and announcements",
  },
  {
    title: "Annual Publications",
    href: "/publications/annual",
    icon: Calendar,
    description: "Yearly publications and reports",
  },
];

export default function PublicationsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Publications
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our magazines, newsletters, and annual publications that showcase the
            achievements, creativity, and vibrant life of our school community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {publications.map((pub) => {
            const Icon = pub.icon;
            return (
              <Card key={pub.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle className="text-lg">{pub.title}</CardTitle>
                  <CardDescription>{pub.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={pub.href}>
                      View <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Photo Gallery Link */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Photo Gallery</CardTitle>
            <CardDescription>
              Browse through our collection of photos showcasing school events, activities, and life at Trojan International School
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/gallery">
                Visit Photo Gallery <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

