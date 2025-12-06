import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, BookOpen, Users, Award, Camera, ArrowRight, School } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Slider / Banner */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&q=80"
            alt="School building"
            fill
            className="object-cover opacity-20"
          priority
            sizes="100vw"
        />
        </div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to Trojan International School
          </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Excellence in Education Since 1998
            </p>
            <p className="text-lg mb-10 text-blue-50">
              Founded by Mrs. Dilrukshi Herath, an AMI Holder with 26 years of experience
              in developing quality education.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                <Link href="/admissions">Apply for Admissions</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/curriculum">Explore Curriculum</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/branches">Our Branches</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A comprehensive educational experience combining national and international curricula
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48 w-full">
                <SafeImage
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80"
                  alt="Students studying"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <BookOpen className="h-12 w-12 text-primary mb-4" />
                <CardTitle>National & International Curriculum</CardTitle>
                <CardDescription>
                  Comprehensive programs designed to meet global standards while honoring local values
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/curriculum">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48 w-full">
                <SafeImage
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
                  alt="School building"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <School className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Primary / Middle / Upper School</CardTitle>
                <CardDescription>
                  Structured learning pathways from early years through advanced levels
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/curriculum">
                    Explore Programs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48 w-full">
                <SafeImage
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                  alt="Graduation"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <GraduationCap className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Global Foundation Programme</CardTitle>
                <CardDescription>
                  Preparing students for international opportunities and higher education
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/curriculum/foundation">
                    Discover More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics / Numbers Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">26+</div>
              <div className="text-sm md:text-base text-gray-600">Years in Operation</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10+</div>
              <div className="text-sm md:text-base text-gray-600">Branches</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">Multiple</div>
              <div className="text-sm md:text-base text-gray-600">Leaf Schools</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">Multiple</div>
              <div className="text-sm md:text-base text-gray-600">Daycares</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">1000+</div>
              <div className="text-sm md:text-base text-gray-600">Students</div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">News & Updates</h2>
            <Button asChild variant="outline">
              <Link href="/news">View All News</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 1, img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80", title: "Annual Sports Day Celebration" },
              { id: 2, img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80", title: "Science Fair 2024 Winners" },
              { id: 3, img: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80", title: "New Library Opening Ceremony" },
            ].map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow overflow-hidden hover-lift animate-fade-in">
              <div className="relative h-48 w-full">
                <SafeImage
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
                <CardHeader>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription>Published on {new Date().toLocaleDateString()}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Stay updated with the latest news, achievements, and events from Trojan International School.
                  </p>
                  <Button asChild variant="link" className="p-0">
                    <Link href="/news">
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Council Preview */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto">
                <SafeImage
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                  alt="Advisory Council"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-2xl md:text-3xl">Advisory Council</CardTitle>
                  <CardDescription>
                    Our governance structure ensures excellence and accountability
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-gray-600 mb-6">
                    The Trojan International School Advisory Council brings together experienced educators,
                    community leaders, and experts to guide our institution towards continued excellence.
                    Learn more about our governance structure and the dedicated individuals who shape our future.
          </p>
                  <Button asChild>
                    <Link href="/about/governance">
                      Learn About Our Governance <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Gallery / Life At School Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Life At School</h2>
            <Button asChild variant="outline">
              <Link href="/gallery">View Full Gallery</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&q=80",
              "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=80",
              "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80",
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
              "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
              "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
              "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
              "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
            ].map((img, index) => (
              <div
                key={index}
                className="aspect-square rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer relative"
          >
                <SafeImage
                  src={img}
                  alt={`School life ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Logos or Accreditation */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8">
            Accreditations & Partnerships
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="h-16 w-32 bg-gray-300 rounded flex items-center justify-center">
              <Award className="h-8 w-8 text-gray-500" />
            </div>
            <div className="h-16 w-32 bg-gray-300 rounded flex items-center justify-center">
              <Award className="h-8 w-8 text-gray-500" />
            </div>
            <div className="h-16 w-32 bg-gray-300 rounded flex items-center justify-center">
              <Award className="h-8 w-8 text-gray-500" />
            </div>
            <div className="h-16 w-32 bg-gray-300 rounded flex items-center justify-center">
              <Award className="h-8 w-8 text-gray-500" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
