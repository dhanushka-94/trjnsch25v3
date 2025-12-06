import SafeImage from "@/components/SafeImage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera } from "lucide-react";

export default function GalleryPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Photo Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore moments from school life, events, activities, and achievements at
            Trojan International School.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&q=80",
            "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=80",
            "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80",
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
            "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
            "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
            "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=80",
            "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80",
            "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&q=80",
            "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
            "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
          ].map((img, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer relative group"
            >
              <SafeImage
                src={img}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Gallery Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="overflow-hidden">
              <div className="relative h-48 w-full">
                <SafeImage
                  src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"
                  alt="School Events"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>School Events</CardTitle>
                <CardDescription>Annual functions, celebrations, and special events</CardDescription>
              </CardHeader>
            </Card>
            <Card className="overflow-hidden">
              <div className="relative h-48 w-full">
                <SafeImage
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
                  alt="Sports & Activities"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Sports & Activities</CardTitle>
                <CardDescription>Athletic competitions and extracurricular activities</CardDescription>
              </CardHeader>
            </Card>
            <Card className="overflow-hidden">
              <div className="relative h-48 w-full">
                <SafeImage
                  src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80"
                  alt="Academic Life"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Academic Life</CardTitle>
                <CardDescription>Classroom activities, labs, and academic achievements</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

