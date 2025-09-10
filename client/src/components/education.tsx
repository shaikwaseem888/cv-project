import { GraduationCap, Award } from "lucide-react";
import { FaAws, FaCertificate } from "react-icons/fa";
import type { Education as EducationType, Certification } from "@shared/schema";

interface EducationProps {
  education: EducationType;
  certifications: Certification[];
}

export function Education({ education, certifications }: EducationProps) {
  const getCertificationIcon = (iconType?: string) => {
    switch (iconType) {
      case "aws":
        return <FaAws className="text-orange-500 text-xl" />;
      default:
        return <FaCertificate className="text-blue-500 text-xl" />;
    }
  };

  return (
    <section className="bg-card rounded-lg shadow-md border border-border p-6">
      <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <GraduationCap className="text-primary h-6 w-6" />
        Education & Certifications
      </h3>
      
      <div className="space-y-6">
        <div 
          className="border-l-4 border-primary pl-4"
          data-testid="education-degree"
        >
          <h4 className="text-xl font-semibold text-foreground">
            {education.degree}
          </h4>
          <div className="text-primary font-medium">
            {education.institution}
          </div>
          <div className="text-muted-foreground">
            {education.duration}
          </div>
          <p className="text-foreground mt-2">
            {education.description}
          </p>
        </div>

        <div>
          <h4 className="text-lg font-medium text-foreground mb-3">
            Professional Certifications
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 bg-muted rounded-md"
                data-testid={`certification-${index}`}
              >
                {getCertificationIcon(cert.icon)}
                <div>
                  <div className="font-medium">{cert.name}</div>
                  <div className="text-sm text-muted-foreground">{cert.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
