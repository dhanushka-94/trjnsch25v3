import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function LyceumerConceptPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">The Lyceumer Concept</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <BookOpen className="h-10 w-10 text-primary mb-4" />
            <CardTitle className="text-2xl">School Identity Philosophy</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              The Lyceumer Concept represents our unique educational philosophy and school identity.
              It embodies our commitment to creating an environment where learning is not just
              academic, but a holistic journey of discovery and growth.
            </p>
            <p className="text-gray-700 mb-4">
              A "Lyceumer" is more than just a student—they are a learner, a thinker, a creator,
              and a responsible member of the global community. This concept guides everything we
              do, from curriculum design to student activities and community engagement.
            </p>
            <p className="text-gray-700 mb-4">
              Our approach emphasizes critical thinking, creativity, collaboration, and character
              development. We believe that education should prepare students not just for exams,
              but for life—equipping them with the skills, knowledge, and values they need to
              navigate an increasingly complex world.
            </p>
            <p className="text-gray-700">
              The Lyceumer Concept is reflected in our teaching methods, our school culture, and
              our commitment to nurturing well-rounded individuals who are prepared to make
              meaningful contributions to society.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

