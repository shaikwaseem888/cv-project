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
      <Navigation className="no-print" />

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-12">
        {/* Contact Information */}
        <section id="contact">
          <ContactInfo profile={profile} />
        </section>

        {/* Career Summary */}
        <section id="summary">
          <CareerSummary summary={profile.careerSummary} />
        </section>

        {/* Work Experience */}
        <section id="experience">
          <WorkExperience experiences={profile.experiences} />
        </section>

        {/* Skills */}
        <section id="skills">
          <Skills skills={profile.skills} />
        </section>

        {/* Education */}
        <section id="education">
          <Education 
            education={profile.education} 
            certifications={profile.certifications} 
          />
        </section>

        {/* Awards */}
        <section id="awards">
          <Awards awards={profile.awards} />
        </section>

        {/* Portfolio Showcases */}
        <section id="portfolio">
          <PortfolioShowcases showcases={profile.portfolioShowcases} />
        </section>

        {/* Print Button & Admin Link */}
        <div className="no-print text-center space-y-4">
          <Button 
            onClick={handlePrint}
            size="lg"
            className="shadow-md hover:shadow-lg"
            data-testid="button-print"
          >
            <Printer className="mr-2 h-4 w-4" />
            Download as PDF
          </Button>
          <div className="space-y-2">
            {isAuthenticated && !id && !username ? (
              <div className="flex flex-col gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  asChild
                  data-testid="button-admin"
                >
                  <a href="/admin">
                    <Edit className="mr-2 h-3 w-3" />
                    Edit CV
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={async () => {
                    await fetch('/api/logout', { method: 'POST' });
                    window.location.reload();
                  }}
                  data-testid="button-logout"
                >
                  <LogIn className="mr-2 h-3 w-3" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button 
                variant="outline" 
                size="sm" 
                asChild
                data-testid="button-login"
              >
                <a href="/auth">
                  <LogIn className="mr-2 h-3 w-3" />
                  Login to Edit
                </a>
              </Button>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="no-print bg-card border-t border-border mt-12">
        <div className="max-w-4xl mx-auto px-6 py-8 text-center">
          <p className="text-muted-foreground">
            © 2024 {profile.fullName}. This CV was built with modern web technologies for optimal viewing and printing.
          </p>
        </div>
      </footer>
    </div>
  );
}
