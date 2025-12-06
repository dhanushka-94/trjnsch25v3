import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, BookOpen, MapPin, Phone } from "lucide-react";

export default function BookshopsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Bookshops & Merchandise
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find all your educational materials and school merchandise at our bookshops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <ShoppingBag className="h-10 w-10 text-primary mb-4" />
              <CardTitle className="text-2xl">School Merchandise</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Show your Trojan International School pride with our official merchandise including
                uniforms, accessories, and school-branded items.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• School uniforms</li>
                <li>• Sports wear</li>
                <li>• School bags and accessories</li>
                <li>• Branded stationery</li>
                <li>• Gift items</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <BookOpen className="h-10 w-10 text-primary mb-4" />
              <CardTitle className="text-2xl">Bookshop Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Our bookshops provide all required textbooks, workbooks, and educational materials
                for students across all grade levels.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Available at all branch locations</span>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Contact your branch for specific hours</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>How to Purchase</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              You can visit our bookshops at any of our branch locations during school hours.
              For specific inquiries about availability, pricing, or special orders, please
              contact your branch administration office.
            </p>
            <Button asChild variant="outline">
              <a href="/contact">Contact Us for More Information</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

