import { useQuery } from "@tanstack/react-query";
import { CVHeader } from "@/components/cv-header";
import { Navigation } from "@/components/navigation";
import { ContactInfo } from "@/components/contact-info";
import { CareerSummary } from "@/components/career-summary";
import { WorkExperience } from "@/components/work-experience";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Awards } from "@/components/awards";
import { PortfolioShowcases } from "@/components/portfolio-showcases";
import { CustomSectionsDisplay } from "@/components/custom-sections-display";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Printer, Edit, LogIn } from "lucide-react";
import { useParams } from "wouter";
import type { CVProfile } from "@shared/schema";

export default function CVPage() {
  const { isAuthenticated } = useAuth();
  const { id, username } = useParams();
  
  // Determine which API endpoint to use based on URL parameters
  let apiEndpoint: string;
  if (id) {
    // /cv/:id route
    apiEndpoint = `/api/cv-profiles/${id}`;
  } else if (username) {
    // /:username route
    apiEndpoint = `/api/cv-profiles/by-username/${username}`;
  } else {
    // Root route
    apiEndpoint = isAuthenticated ? "/api/my-cv" : "/api/cv-profiles/demo";
  }
  
  const { data: profile, isLoading, error } = useQuery<CVProfile>({
    queryKey: [apiEndpoint],
  });

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading CV...</p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Failed to load CV profile</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <CVHeader profile={profile} />

      {/* Navigation */}
      <Navigation className="no-print" sectionVisibility={profile.sectionVisibility} />

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-12">
        {/* Contact Information */}
        {profile.sectionVisibility?.contact !== false && (
          <section id="contact">
            <ContactInfo profile={profile} />
          </section>
        )}

        {/* Career Summary */}
        {profile.sectionVisibility?.summary !== false && (
          <section id="summary">
            <CareerSummary summary={profile.careerSummary} />
          </section>
        )}

        {/* Work Experience */}
        {profile.sectionVisibility?.experience !== false && (
          <section id="experience">
            <WorkExperience experiences={profile.experiences} />
          </section>
        )}

        {/* Skills */}
        {profile.sectionVisibility?.skills !== false && (
          <section id="skills">
            <Skills skills={profile.skills} />
          </section>
        )}

        {/* Education */}
        {profile.sectionVisibility?.education !== false && (
          <section id="education">
            <Education 
              education={profile.education} 
              certifications={profile.certifications} 
            />
          </section>
        )}

        {/* Awards */}
        {profile.sectionVisibility?.awards !== false && (
          <section id="awards">
            <Awards awards={profile.awards} />
          </section>
        )}

        {/* Portfolio Showcases */}
        {profile.sectionVisibility?.portfolio !== false && (
          <section id="portfolio">
            <PortfolioShowcases showcases={profile.portfolioShowcases} />
          </section>
        )}

        {/* Custom Sections */}
        <CustomSectionsDisplay sections={profile.customSections || []} />

        {/* Print Button */}
        <div className="no-print text-center">
          <Button 
            onClick={handlePrint}
            size="lg"
            className="shadow-md hover:shadow-lg"
            data-testid="button-print"
          >
            <Printer className="mr-2 h-4 w-4" />
            Download as PDF
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="no-print bg-card border-t border-border mt-12">
        <div className="max-w-4xl mx-auto px-6 py-8 text-center">
          <p className="text-muted-foreground">
            © 2024 {profile.fullName}. This CV was built with modern web technologies for optimal viewing and printing.
          </p>
          <div className="mt-4 pt-4 border-t border-border/50">
            <p className="text-sm text-muted-foreground/80">
              Built by{" "}
              <a 
                href="https://replit.com/@DeepakSinghRepl" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors font-medium"
                data-testid="developer-attribution"
              >
                Deepak Singh
              </a>
              {" "}• Professional CV Platform • Modern Web Development
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
