import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Newspaper, Award, FileText, ArrowRight } from "lucide-react";

const newsCategories = [
  {
    title: "Latest News",
    href: "/news/latest",
    icon: Newspaper,
    description: "Stay updated with the latest happenings at our school",
  },
  {
    title: "School Updates",
    href: "/news/updates",
    icon: Newspaper,
    description: "Important announcements and school updates",
  },
  {
    title: "Achievements",
    href: "/news/achievements",
    icon: Award,
    description: "Celebrating our students' and school's accomplishments",
  },
  {
    title: "Editorials / Articles",
    href: "/news/editorials",
    icon: FileText,
    description: "In-depth articles and thought pieces",
  },
];

export default function NewsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            News & Blogs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay connected with the latest news, updates, achievements, and insights from
            Trojan International School.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {newsCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={category.href}>
                      View <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Sample News Items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 1, img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80", title: "Annual Sports Day Celebration" },
            { id: 2, img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80", title: "Science Fair 2024 Winners" },
            { id: 3, img: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80", title: "New Library Opening Ceremony" },
            { id: 4, img: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80", title: "Student Art Exhibition" },
            { id: 5, img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80", title: "Mathematics Olympiad Success" },
            { id: 6, img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80", title: "Graduation Ceremony 2024" },
          ].map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 w-full">
                <SafeImage
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>Published on {new Date().toLocaleDateString()}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Stay updated with the latest news and events from Trojan International School.
                </p>
                <Button asChild variant="link" className="p-0">
                  <Link href={`/news/article-${item.id}`}>
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

