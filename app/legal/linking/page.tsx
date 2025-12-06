import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LinkingPolicyPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Linking Policy</h1>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Links to External Websites</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Our website may contain links to external websites that are not operated by Trojan
              International School. We have no control over the content and practices of these
              external sites and are not responsible for their content, privacy policies, or practices.
            </p>
            <p className="text-gray-700">
              We encourage you to review the terms and privacy policies of any external websites
              you visit through links on our site.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Linking to Our Website</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              You may link to our website, provided that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>The link does not imply endorsement or association with Trojan International School</li>
              <li>The link is not used in a misleading or deceptive manner</li>
              <li>The linking site does not contain inappropriate or offensive content</li>
              <li>The link opens in a new window or tab</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              For questions about our Linking Policy, please contact us at info@trojaninternational.lk
              or call 077 186 8683.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

