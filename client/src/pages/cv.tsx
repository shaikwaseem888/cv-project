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

        {/* Professional Development Sections */}
        {profile.sectionVisibility?.certifications !== false && (
          <section id="certifications">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Certifications & Licenses</h2>
              <p className="text-muted-foreground">
                Professional certifications and industry licenses will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.publications !== false && (
          <section id="publications">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Publications</h2>
              {profile.publications && profile.publications.length > 0 ? (
                <div className="space-y-4">
                  {profile.publications.map((publication, index) => (
                    <div key={publication.id} className="border-l-4 border-primary/20 pl-4">
                      <h3 className="font-semibold text-foreground">{publication.title}</h3>
                      <p className="text-primary">{publication.authors}</p>
                      <p className="text-muted-foreground text-sm">
                        {publication.journal} ({publication.year})
                      </p>
                      <p className="text-sm mt-2">{publication.description}</p>
                      {(publication.doi || publication.url) && (
                        <div className="flex gap-2 mt-2">
                          {publication.doi && (
                            <a 
                              href={`https://doi.org/${publication.doi}`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary/80 text-sm underline"
                            >
                              DOI: {publication.doi}
                            </a>
                          )}
                          {publication.url && (
                            <a 
                              href={publication.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary/80 text-sm underline"
                            >
                              View Publication
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No publications added yet.</p>
              )}
            </div>
          </section>
        )}

        {profile.sectionVisibility?.conferences !== false && (
          <section id="conferences">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Conferences & Speaking</h2>
              <p className="text-muted-foreground">
                Speaking engagements and conference presentations will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.training !== false && (
          <section id="training">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Training & Workshops</h2>
              <p className="text-muted-foreground">
                Professional training sessions and workshops attended will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.professionalDevelopment !== false && (
          <section id="professionalDevelopment">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Professional Development</h2>
              <p className="text-muted-foreground">
                Continuous learning and skill enhancement activities will be displayed here.
              </p>
            </div>
          </section>
        )}

        {/* Academic & Research Sections */}
        {profile.sectionVisibility?.research !== false && (
          <section id="research">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Research Experience</h2>
              <p className="text-muted-foreground">
                Academic and professional research projects will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.patents !== false && (
          <section id="patents">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Patents</h2>
              <p className="text-muted-foreground">
                Intellectual property and patent applications will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.academicProjects !== false && (
          <section id="academicProjects">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Academic Projects</h2>
              <p className="text-muted-foreground">
                University projects and academic work will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.honors !== false && (
          <section id="honors">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Honors & Distinctions</h2>
              <p className="text-muted-foreground">
                Academic honors and special recognitions will be displayed here.
              </p>
            </div>
          </section>
        )}

        {/* Personal & Community Sections */}
        {profile.sectionVisibility?.volunteer !== false && (
          <section id="volunteer">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Volunteer Experience</h2>
              <p className="text-muted-foreground">
                Community service and volunteer work will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.languages !== false && (
          <section id="languages">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Languages</h2>
              {profile.languages && profile.languages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profile.languages.map((language, index) => (
                    <div key={language.id} className="border rounded-lg p-4">
                      <h3 className="font-semibold text-foreground">{language.language}</h3>
                      <p className="text-primary">{language.proficiency}</p>
                      {language.certifications && (
                        <p className="text-muted-foreground text-sm mt-1">
                          Certifications: {language.certifications}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No languages added yet.</p>
              )}
            </div>
          </section>
        )}

        {profile.sectionVisibility?.interests !== false && (
          <section id="interests">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Interests & Hobbies</h2>
              <p className="text-muted-foreground">
                Personal interests and recreational activities will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.communityService !== false && (
          <section id="communityService">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Community Service</h2>
              <p className="text-muted-foreground">
                Community involvement and social contributions will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.leadership !== false && (
          <section id="leadership">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Leadership Experience</h2>
              <p className="text-muted-foreground">
                Leadership roles and team management experience will be displayed here.
              </p>
            </div>
          </section>
        )}

        {/* Professional Network Sections */}
        {profile.sectionVisibility?.affiliations !== false && (
          <section id="affiliations">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Professional Affiliations</h2>
              <p className="text-muted-foreground">
                Professional organizations and memberships will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.references !== false && (
          <section id="references">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">References</h2>
              {profile.references && profile.references.length > 0 ? (
                <div className="space-y-4">
                  {profile.references.map((reference, index) => (
                    <div key={reference.id} className="border-l-4 border-primary/20 pl-4">
                      <h3 className="font-semibold text-foreground">{reference.name}</h3>
                      <p className="text-primary">{reference.title}</p>
                      <p className="text-muted-foreground text-sm">{reference.company}</p>
                      <div className="mt-2 space-y-1">
                        <p className="text-sm">Email: {reference.email}</p>
                        <p className="text-sm">Phone: {reference.phone}</p>
                        <p className="text-sm">Relationship: {reference.relationship}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No references added yet.</p>
              )}
            </div>
          </section>
        )}

        {profile.sectionVisibility?.testimonials !== false && (
          <section id="testimonials">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Testimonials</h2>
              <p className="text-muted-foreground">
                Professional recommendations and endorsements will be displayed here.
              </p>
            </div>
          </section>
        )}

        {/* Additional Information Sections */}
        {profile.sectionVisibility?.militaryService !== false && (
          <section id="militaryService">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Military Service</h2>
              <p className="text-muted-foreground">
                Military experience and service record will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.internships !== false && (
          <section id="internships">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Internships</h2>
              <p className="text-muted-foreground">
                Internship experiences and training programs will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.technicalProjects !== false && (
          <section id="technicalProjects">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Technical Projects</h2>
              <p className="text-muted-foreground">
                Software projects and technical implementations will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.careerHighlights !== false && (
          <section id="careerHighlights">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Career Highlights</h2>
              <p className="text-muted-foreground">
                Key career milestones and achievements will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.coreCompetencies !== false && (
          <section id="coreCompetencies">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Core Competencies</h2>
              <p className="text-muted-foreground">
                Key skills and areas of expertise will be displayed here.
              </p>
            </div>
          </section>
        )}

        {profile.sectionVisibility?.industryKnowledge !== false && (
          <section id="industryKnowledge">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">Industry Knowledge</h2>
              <p className="text-muted-foreground">
                Specialized industry experience and insights will be displayed here.
              </p>
            </div>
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
