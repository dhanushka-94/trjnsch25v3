import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OtherBranchesPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Other Branches</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Additional Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Trojan International School continues to expand its network of branches to serve
              more communities across Sri Lanka. Additional branch locations and information
              will be updated here as they become available.
            </p>
            <p className="text-gray-700">
              For information about specific branch locations, please contact our main office
              at 077 186 8683 or email info@trojaninternational.lk.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

