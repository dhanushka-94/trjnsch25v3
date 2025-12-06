import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfUsePage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Terms of Use</h1>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Acceptance of Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              By accessing and using the Trojan International School website, you accept and agree
              to be bound by these Terms of Use. If you do not agree to these terms, please do
              not use our website.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Use of Website</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">You agree to use this website only for lawful purposes and in a manner that:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Does not infringe the rights of others</li>
              <li>Does not interfere with or disrupt the website or servers</li>
              <li>Does not transmit any harmful or malicious code</li>
              <li>Complies with all applicable laws and regulations</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Intellectual Property</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              All content on this website, including text, graphics, logos, images, and software,
              is the property of Trojan International School or its content suppliers and is protected
              by copyright and other intellectual property laws.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Disclaimer</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              The information on this website is provided "as is" without warranties of any kind.
              We strive to keep information accurate and up-to-date, but we do not guarantee the
              completeness or accuracy of all information.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              For questions about these Terms of Use, please contact us at info@trojaninternational.lk
              or call 077 186 8683.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

