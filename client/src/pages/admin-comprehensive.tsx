import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Edit, Save, ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { VideoUploader } from "@/components/VideoUploader";
import { SectionManager } from "@/components/section-manager";
import { SectionVisibilityManager } from "@/components/section-visibility-manager";
import type { 
  CVProfile, InsertCVProfile, Experience, Award, PortfolioShowcase, Skills, CustomSection, SectionVisibility,
  Reference, Publication, Language, VolunteerExperience, Conference, Training, ResearchExperience, 
  Patent, AcademicProject, Honor, Interest, CommunityService, LeadershipExperience, 
  ProfessionalAffiliation, Testimonial, MilitaryService, Internship, TechnicalProject,
  CareerHighlight, CoreCompetency, IndustryKnowledge, ProfessionalDevelopment 
} from "@shared/schema";

export default function AdminPage() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<InsertCVProfile>>({});
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [skills, setSkills] = useState<Skills>({ frontend: [], backend: [], devops: [], soft: [] });
  const [awards, setAwards] = useState<Award[]>([]);
  const [portfolios, setPortfolios] = useState<PortfolioShowcase[]>([]);
  const [customSections, setCustomSections] = useState<CustomSection[]>([]);
  
  // New section state variables
  const [references, setReferences] = useState<Reference[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [volunteerExperience, setVolunteerExperience] = useState<VolunteerExperience[]>([]);
  const [conferences, setConferences] = useState<Conference[]>([]);
  const [training, setTraining] = useState<Training[]>([]);
  const [researchExperience, setResearchExperience] = useState<ResearchExperience[]>([]);
  const [patents, setPatents] = useState<Patent[]>([]);
  const [academicProjects, setAcademicProjects] = useState<AcademicProject[]>([]);
  const [honors, setHonors] = useState<Honor[]>([]);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [communityService, setCommunityService] = useState<CommunityService[]>([]);
  const [leadershipExperience, setLeadershipExperience] = useState<LeadershipExperience[]>([]);
  const [professionalAffiliations, setProfessionalAffiliations] = useState<ProfessionalAffiliation[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [militaryService, setMilitaryService] = useState<MilitaryService[]>([]);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [technicalProjects, setTechnicalProjects] = useState<TechnicalProject[]>([]);
  const [careerHighlights, setCareerHighlights] = useState<CareerHighlight[]>([]);
  const [coreCompetencies, setCoreCompetencies] = useState<CoreCompetency[]>([]);
  const [industryKnowledge, setIndustryKnowledge] = useState<IndustryKnowledge[]>([]);
  const [professionalDevelopment, setProfessionalDevelopment] = useState<ProfessionalDevelopment[]>([]);
  const [sectionVisibility, setSectionVisibility] = useState<SectionVisibility>({
    contact: true,
    summary: true,
    experience: true,
    skills: true,
    education: true,
    awards: true,
    portfolio: true,
  });

  const { data: profile, isLoading } = useQuery<CVProfile>({
    queryKey: ["/api/my-cv"],
  });

  const updateMutation = useMutation({
    mutationFn: (updates: Partial<InsertCVProfile>) =>
      apiRequest("PATCH", "/api/my-cv", updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/my-cv"] });
      // Also invalidate public CV views to reflect changes immediately
      queryClient.invalidateQueries({ 
        predicate: (query) => {
          const key = query.queryKey?.[0];
          return typeof key === 'string' && key.startsWith('/api/cv-profiles');
        }
      });
      setIsEditing(false);
      toast({
        title: "Success!",
        description: "Your CV has been updated successfully.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/auth";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update CV. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  useEffect(() => {
    if (profile && isEditing) {
      setFormData({
        fullName: profile.fullName,
        jobTitle: profile.jobTitle,
        tagline: profile.tagline,
        email: profile.email,
        phone: profile.phone,
        location: profile.location,
        linkedin: profile.linkedin,
        photoUrl: profile.photoUrl || "",
        careerSummary: profile.careerSummary,
      });
      setExperiences([...profile.experiences]);
      setSkills({ ...profile.skills });
      setAwards([...profile.awards]);
      setPortfolios([...profile.portfolioShowcases]);
      setCustomSections([...profile.customSections || []]);
      
      // Initialize new section state variables
      setReferences([...profile.references || []]);
      setPublications([...profile.publications || []]);
      setLanguages([...profile.languages || []]);
      setVolunteerExperience([...profile.volunteerExperience || []]);
      setConferences([...profile.conferences || []]);
      setTraining([...profile.training || []]);
      setResearchExperience([...profile.researchExperience || []]);
      setPatents([...profile.patents || []]);
      setAcademicProjects([...profile.academicProjects || []]);
      setHonors([...profile.honors || []]);
      setInterests([...profile.interests || []]);
      setCommunityService([...profile.communityService || []]);
      setLeadershipExperience([...profile.leadershipExperience || []]);
      setProfessionalAffiliations([...profile.professionalAffiliations || []]);
      setTestimonials([...profile.testimonials || []]);
      setMilitaryService([...profile.militaryService || []]);
      setInternships([...profile.internships || []]);
      setTechnicalProjects([...profile.technicalProjects || []]);
      setCareerHighlights([...profile.careerHighlights || []]);
      setCoreCompetencies([...profile.coreCompetencies || []]);
      setIndustryKnowledge([...profile.industryKnowledge || []]);
      setProfessionalDevelopment([...profile.professionalDevelopment || []]);
      
      setSectionVisibility(profile.sectionVisibility || {
        contact: true,
        summary: true,
        experience: true,
        skills: true,
        education: true,
        awards: true,
        portfolio: true,
      });
    }
  }, [profile, isEditing]);

  const handleSave = () => {
    // Auto-enable section visibility when content is added
    const updatedSectionVisibility = { ...sectionVisibility };
    
    // Enable visibility for sections that have content
    if (references.length > 0) updatedSectionVisibility.references = true;
    if (publications.length > 0) updatedSectionVisibility.publications = true;
    if (languages.length > 0) updatedSectionVisibility.languages = true;
    if (volunteerExperience.length > 0) updatedSectionVisibility.volunteer = true;
    if (conferences.length > 0) updatedSectionVisibility.conferences = true;
    if (training.length > 0) updatedSectionVisibility.training = true;
    if (researchExperience.length > 0) updatedSectionVisibility.research = true;
    if (patents.length > 0) updatedSectionVisibility.patents = true;
    if (academicProjects.length > 0) updatedSectionVisibility.academicProjects = true;
    if (honors.length > 0) updatedSectionVisibility.honors = true;
    if (interests.length > 0) updatedSectionVisibility.interests = true;
    if (communityService.length > 0) updatedSectionVisibility.communityService = true;
    if (leadershipExperience.length > 0) updatedSectionVisibility.leadership = true;
    if (professionalAffiliations.length > 0) updatedSectionVisibility.affiliations = true;
    if (testimonials.length > 0) updatedSectionVisibility.testimonials = true;
    if (militaryService.length > 0) updatedSectionVisibility.militaryService = true;
    if (internships.length > 0) updatedSectionVisibility.internships = true;
    if (technicalProjects.length > 0) updatedSectionVisibility.technicalProjects = true;
    if (careerHighlights.length > 0) updatedSectionVisibility.careerHighlights = true;
    if (coreCompetencies.length > 0) updatedSectionVisibility.coreCompetencies = true;
    if (industryKnowledge.length > 0) updatedSectionVisibility.industryKnowledge = true;
    if (professionalDevelopment.length > 0) updatedSectionVisibility.professionalDevelopment = true;

    const completeUpdate = {
      ...formData,
      experiences,
      skills,
      awards,
      portfolioShowcases: portfolios,
      customSections,
      sectionVisibility: updatedSectionVisibility,
      // Include all new section data
      references,
      publications,
      languages,
      volunteerExperience,
      conferences,
      training,
      researchExperience,
      patents,
      academicProjects,
      honors,
      interests,
      communityService,
      leadershipExperience,
      professionalAffiliations,
      testimonials,
      militaryService,
      internships,
      technicalProjects,
      careerHighlights,
      coreCompetencies,
      industryKnowledge,
      professionalDevelopment,
    };
    updateMutation.mutate(completeUpdate);
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      title: "",
      company: "",
      duration: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      currentlyWorking: false,
      achievements: [""]
    };
    setExperiences([...experiences, newExp]);
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const updated = [...experiences];
    updated[index] = { ...updated[index], [field]: value };
    setExperiences(updated);
  };

  const removeExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const addAward = () => {
    const newAward: Award = {
      id: `award-${Date.now()}`,
      title: "",
      organization: "",
      year: "",
      description: ""
    };
    setAwards([...awards, newAward]);
  };

  const updateAward = (index: number, field: keyof Award, value: string) => {
    const updated = [...awards];
    updated[index] = { ...updated[index], [field]: value };
    setAwards(updated);
  };

  const removeAward = (index: number) => {
    setAwards(awards.filter((_, i) => i !== index));
  };

  const addPortfolio = () => {
    const newPortfolio: PortfolioShowcase = {
      id: `portfolio-${Date.now()}`,
      title: "",
      description: "",
      type: "project",
      technologies: [],
      year: ""
    };
    setPortfolios([...portfolios, newPortfolio]);
  };

  const updatePortfolio = (index: number, field: keyof PortfolioShowcase, value: any) => {
    const updated = [...portfolios];
    updated[index] = { ...updated[index], [field]: value };
    setPortfolios(updated);
  };

  const removePortfolio = (index: number) => {
    setPortfolios(portfolios.filter((_, i) => i !== index));
  };

  // References CRUD functions
  const addReference = () => {
    const newReference: Reference = {
      id: `reference-${Date.now()}`,
      name: "",
      title: "",
      company: "",
      email: "",
      phone: "",
      relationship: ""
    };
    setReferences([...references, newReference]);
  };

  const updateReference = (index: number, field: keyof Reference, value: string) => {
    const updated = [...references];
    updated[index] = { ...updated[index], [field]: value };
    setReferences(updated);
  };

  const removeReference = (index: number) => {
    setReferences(references.filter((_, i) => i !== index));
  };

  // Publications CRUD functions
  const addPublication = () => {
    const newPublication: Publication = {
      id: `publication-${Date.now()}`,
      title: "",
      authors: "",
      journal: "",
      year: "",
      description: ""
    };
    setPublications([...publications, newPublication]);
  };

  const updatePublication = (index: number, field: keyof Publication, value: string) => {
    const updated = [...publications];
    updated[index] = { ...updated[index], [field]: value };
    setPublications(updated);
  };

  const removePublication = (index: number) => {
    setPublications(publications.filter((_, i) => i !== index));
  };

  // Languages CRUD functions
  const addLanguage = () => {
    const newLanguage: Language = {
      id: `language-${Date.now()}`,
      language: "",
      proficiency: "Intermediate",
      certifications: ""
    };
    setLanguages([...languages, newLanguage]);
  };

  const updateLanguage = (index: number, field: keyof Language, value: any) => {
    const updated = [...languages];
    updated[index] = { ...updated[index], [field]: value };
    setLanguages(updated);
  };

  const removeLanguage = (index: number) => {
    setLanguages(languages.filter((_, i) => i !== index));
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading CV data...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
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
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">CV Administration</h1>
            <p className="text-muted-foreground">Update your CV information here</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" asChild data-testid="button-back-to-cv">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to CV
              </Link>
            </Button>
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} data-testid="button-edit">
                <Edit className="mr-2 h-4 w-4" />
                Edit CV
              </Button>
            ) : (
              <Button 
                onClick={handleSave} 
                disabled={updateMutation.isPending}
                data-testid="button-save"
              >
                <Save className="mr-2 h-4 w-4" />
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            )}
          </div>
        </div>

        <Tabs defaultValue="personal" className="w-full">
          <TabsList className="grid w-full grid-cols-10">
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="awards">Awards</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="references">References</TabsTrigger>
            <TabsTrigger value="languages">Languages</TabsTrigger>
            <TabsTrigger value="publications">Publications</TabsTrigger>
            <TabsTrigger value="custom">Custom</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Update your basic personal and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    {isEditing ? (
                      <Input
                        id="fullName"
                        value={formData.fullName || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                        data-testid="input-full-name"
                      />
                    ) : (
                      <p className="text-foreground font-medium" data-testid="text-full-name">
                        {profile.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="jobTitle">Job Title</Label>
                    {isEditing ? (
                      <Input
                        id="jobTitle"
                        value={formData.jobTitle || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
                        data-testid="input-job-title"
                      />
                    ) : (
                      <p className="text-foreground font-medium" data-testid="text-job-title">
                        {profile.jobTitle}
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="tagline">Professional Tagline</Label>
                  {isEditing ? (
                    <Textarea
                      id="tagline"
                      value={formData.tagline || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
                      rows={2}
                      data-testid="input-tagline"
                    />
                  ) : (
                    <p className="text-foreground" data-testid="text-tagline">
                      {profile.tagline}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={formData.email || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        data-testid="input-email"
                      />
                    ) : (
                      <p className="text-foreground font-medium" data-testid="text-email">
                        {profile.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        value={formData.phone || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        data-testid="input-phone"
                      />
                    ) : (
                      <p className="text-foreground font-medium" data-testid="text-phone">
                        {profile.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">Location</Label>
                    {isEditing ? (
                      <Input
                        id="location"
                        value={formData.location || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                        data-testid="input-location"
                      />
                    ) : (
                      <p className="text-foreground font-medium" data-testid="text-location">
                        {profile.location}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="linkedin">LinkedIn Username</Label>
                    {isEditing ? (
                      <Input
                        id="linkedin"
                        value={formData.linkedin || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, linkedin: e.target.value }))}
                        data-testid="input-linkedin"
                      />
                    ) : (
                      <p className="text-foreground font-medium" data-testid="text-linkedin">
                        {profile.linkedin}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="photoUrl">Photo URL</Label>
                  {isEditing ? (
                    <Input
                      id="photoUrl"
                      value={formData.photoUrl || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, photoUrl: e.target.value }))}
                      placeholder="https://example.com/photo.jpg"
                      data-testid="input-photo-url"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-photo-url">
                      {profile.photoUrl || "No photo URL set"}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Career Summary</CardTitle>
                <CardDescription>
                  Your professional summary and key achievements
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Textarea
                    value={formData.careerSummary || ""}
                    onChange={(e) => setFormData(prev => ({ ...prev, careerSummary: e.target.value }))}
                    rows={8}
                    data-testid="input-career-summary"
                  />
                ) : (
                  <div className="prose prose-gray max-w-none" data-testid="text-career-summary">
                    {profile.careerSummary.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="text-foreground leading-relaxed mb-4 last:mb-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experience" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Work Experience</CardTitle>
                    <CardDescription>Manage your professional experience</CardDescription>
                  </div>
                  {isEditing && (
                    <Button onClick={addExperience} size="sm">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Experience
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {experiences.map((exp, index) => (
                  <div key={exp.id} className="border rounded-lg p-4 space-y-4">
                    {isEditing ? (
                      <>
                        <div className="flex justify-between items-start">
                          <div className="grid grid-cols-2 gap-4 flex-1">
                            <div>
                              <Label>Job Title</Label>
                              <Input
                                value={exp.title}
                                onChange={(e) => updateExperience(index, 'title', e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Company</Label>
                              <Input
                                value={exp.company}
                                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                              />
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeExperience(index)}
                            className="ml-4"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Start Date</Label>
                            <div className="flex gap-2">
                              <Select
                                value={exp.startMonth || ""}
                                onValueChange={(value) => updateExperience(index, 'startMonth', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Month" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="January">January</SelectItem>
                                  <SelectItem value="February">February</SelectItem>
                                  <SelectItem value="March">March</SelectItem>
                                  <SelectItem value="April">April</SelectItem>
                                  <SelectItem value="May">May</SelectItem>
                                  <SelectItem value="June">June</SelectItem>
                                  <SelectItem value="July">July</SelectItem>
                                  <SelectItem value="August">August</SelectItem>
                                  <SelectItem value="September">September</SelectItem>
                                  <SelectItem value="October">October</SelectItem>
                                  <SelectItem value="November">November</SelectItem>
                                  <SelectItem value="December">December</SelectItem>
                                </SelectContent>
                              </Select>
                              <Input
                                placeholder="Year"
                                value={exp.startYear || ""}
                                onChange={(e) => updateExperience(index, 'startYear', e.target.value)}
                              />
                            </div>
                          </div>
                          <div>
                            <Label>End Date</Label>
                            <div className="flex gap-2">
                              <Select
                                value={exp.endMonth || ""}
                                onValueChange={(value) => updateExperience(index, 'endMonth', value)}
                                disabled={exp.currentlyWorking}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Month" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="January">January</SelectItem>
                                  <SelectItem value="February">February</SelectItem>
                                  <SelectItem value="March">March</SelectItem>
                                  <SelectItem value="April">April</SelectItem>
                                  <SelectItem value="May">May</SelectItem>
                                  <SelectItem value="June">June</SelectItem>
                                  <SelectItem value="July">July</SelectItem>
                                  <SelectItem value="August">August</SelectItem>
                                  <SelectItem value="September">September</SelectItem>
                                  <SelectItem value="October">October</SelectItem>
                                  <SelectItem value="November">November</SelectItem>
                                  <SelectItem value="December">December</SelectItem>
                                </SelectContent>
                              </Select>
                              <Input
                                placeholder="Year"
                                value={exp.endYear || ""}
                                onChange={(e) => updateExperience(index, 'endYear', e.target.value)}
                                disabled={exp.currentlyWorking}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={`currently-working-${index}`}
                            checked={exp.currentlyWorking || false}
                            onChange={(e) => updateExperience(index, 'currentlyWorking', e.target.checked)}
                            className="rounded"
                          />
                          <Label htmlFor={`currently-working-${index}`}>Currently working here</Label>
                        </div>
                        <div>
                          <Label>Achievements (one per line)</Label>
                          <Textarea
                            value={exp.achievements.join('\n')}
                            onChange={(e) => updateExperience(index, 'achievements', e.target.value.split('\n'))}
                            rows={3}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h4 className="font-semibold">{exp.title}</h4>
                          <p className="text-primary">{exp.company}</p>
                          <p className="text-muted-foreground text-sm">{exp.duration}</p>
                        </div>
                        <ul className="list-disc pl-5 space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm">{achievement}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Skills & Technologies</CardTitle>
                <CardDescription>Manage your technical and soft skills by category</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isEditing ? (
                  <div className="space-y-6">
                    <div>
                      <Label>Frontend Technologies</Label>
                      <Textarea
                        value={skills.frontend.join('\n')}
                        onChange={(e) => setSkills(prev => ({ ...prev, frontend: e.target.value.split('\n').filter(s => s.trim()) }))}
                        placeholder="React\nVue.js\nTypeScript\nTailwind CSS"
                        rows={4}
                        data-testid="input-frontend-skills"
                      />
                      <p className="text-sm text-muted-foreground mt-1">Enter one skill per line</p>
                    </div>
                    <div>
                      <Label>Backend Technologies</Label>
                      <Textarea
                        value={skills.backend.join('\n')}
                        onChange={(e) => setSkills(prev => ({ ...prev, backend: e.target.value.split('\n').filter(s => s.trim()) }))}
                        placeholder="Node.js\nPython\nPostgreSQL\nMongoDB"
                        rows={4}
                        data-testid="input-backend-skills"
                      />
                      <p className="text-sm text-muted-foreground mt-1">Enter one skill per line</p>
                    </div>
                    <div>
                      <Label>DevOps & Tools</Label>
                      <Textarea
                        value={skills.devops.join('\n')}
                        onChange={(e) => setSkills(prev => ({ ...prev, devops: e.target.value.split('\n').filter(s => s.trim()) }))}
                        placeholder="Docker\nKubernetes\nAWS\nGitHub Actions"
                        rows={4}
                        data-testid="input-devops-skills"
                      />
                      <p className="text-sm text-muted-foreground mt-1">Enter one skill per line</p>
                    </div>
                    <div>
                      <Label>Soft Skills</Label>
                      <Textarea
                        value={skills.soft.join('\n')}
                        onChange={(e) => setSkills(prev => ({ ...prev, soft: e.target.value.split('\n').filter(s => s.trim()) }))}
                        placeholder="Team Leadership\nProject Management\nCross-functional Collaboration"
                        rows={4}
                        data-testid="input-soft-skills"
                      />
                      <p className="text-sm text-muted-foreground mt-1">Enter one skill per line</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2">Frontend Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {profile.skills.frontend.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Backend Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {profile.skills.backend.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-green-100 text-green-800 rounded-md text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">DevOps & Tools</h4>
                      <div className="flex flex-wrap gap-2">
                        {profile.skills.devops.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-purple-100 text-purple-800 rounded-md text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Soft Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {profile.skills.soft.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-orange-100 text-orange-800 rounded-md text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="awards" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Awards & Recognition</CardTitle>
                    <CardDescription>Manage your professional awards and recognition</CardDescription>
                  </div>
                  {isEditing && (
                    <Button onClick={addAward} size="sm">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Award
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {awards.map((award, index) => (
                  <div key={award.id} className="border rounded-lg p-4 space-y-4">
                    {isEditing ? (
                      <>
                        <div className="flex justify-between items-start">
                          <div className="grid grid-cols-2 gap-4 flex-1">
                            <div>
                              <Label>Award Title</Label>
                              <Input
                                value={award.title}
                                onChange={(e) => updateAward(index, 'title', e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Organization</Label>
                              <Input
                                value={award.organization}
                                onChange={(e) => updateAward(index, 'organization', e.target.value)}
                              />
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeAward(index)}
                            className="ml-4"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div>
                          <Label>Year</Label>
                          <Input
                            value={award.year}
                            onChange={(e) => updateAward(index, 'year', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            value={award.description}
                            onChange={(e) => updateAward(index, 'description', e.target.value)}
                            rows={2}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h4 className="font-semibold">{award.title}</h4>
                          <p className="text-primary">{award.organization}</p>
                          <p className="text-muted-foreground text-sm">{award.year}</p>
                        </div>
                        <p className="text-sm">{award.description}</p>
                      </>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Portfolio Showcases</CardTitle>
                    <CardDescription>Manage your project portfolio and demos</CardDescription>
                  </div>
                  {isEditing && (
                    <Button onClick={addPortfolio} size="sm">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Portfolio Item
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {portfolios.map((portfolio, index) => (
                  <div key={portfolio.id} className="border rounded-lg p-4 space-y-4">
                    {isEditing ? (
                      <>
                        <div className="flex justify-between items-start">
                          <div className="grid grid-cols-2 gap-4 flex-1">
                            <div>
                              <Label>Project Title</Label>
                              <Input
                                value={portfolio.title}
                                onChange={(e) => updatePortfolio(index, 'title', e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Type</Label>
                              <Select
                                value={portfolio.type}
                                onValueChange={(value) => updatePortfolio(index, 'type', value as "project" | "video" | "demo")}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="project">Project</SelectItem>
                                  <SelectItem value="video">Video Demo</SelectItem>
                                  <SelectItem value="demo">Live Demo</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removePortfolio(index)}
                            className="ml-4"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            value={portfolio.description}
                            onChange={(e) => updatePortfolio(index, 'description', e.target.value)}
                            rows={2}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>URL</Label>
                            <Input
                              value={portfolio.url || ''}
                              onChange={(e) => updatePortfolio(index, 'url', e.target.value)}
                              placeholder="https://github.com/..."
                            />
                          </div>
                          <div>
                            <Label>Video URL</Label>
                            <Input
                              value={portfolio.videoUrl || ''}
                              onChange={(e) => updatePortfolio(index, 'videoUrl', e.target.value)}
                              placeholder="https://youtube.com/... or upload a video below"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Image URL</Label>
                            <Input
                              value={portfolio.imageUrl || ''}
                              onChange={(e) => updatePortfolio(index, 'imageUrl', e.target.value)}
                              placeholder="https://example.com/image.jpg"
                            />
                          </div>
                          <div>
                            <Label>Year</Label>
                            <Input
                              value={portfolio.year}
                              onChange={(e) => updatePortfolio(index, 'year', e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Technologies (comma-separated)</Label>
                            <Input
                              value={portfolio.technologies.join(', ')}
                              onChange={(e) => updatePortfolio(index, 'technologies', e.target.value.split(', ').filter(t => t.trim()))}
                              placeholder="React, Node.js, PostgreSQL"
                            />
                          </div>
                          <VideoUploader
                            value={portfolio.videoUrl || ''}
                            onChange={(url) => updatePortfolio(index, 'videoUrl', url)}
                            disabled={false}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h4 className="font-semibold">{portfolio.title}</h4>
                          <p className="text-muted-foreground text-sm">{portfolio.type} • {portfolio.year}</p>
                        </div>
                        <p className="text-sm">{portfolio.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {portfolio.technologies.map((tech, i) => (
                            <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                        {(portfolio.url || portfolio.videoUrl) && (
                          <div className="flex gap-2">
                            {portfolio.url && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={portfolio.url} target="_blank" rel="noopener noreferrer">
                                  View Project
                                </a>
                              </Button>
                            )}
                            {portfolio.videoUrl && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={portfolio.videoUrl} target="_blank" rel="noopener noreferrer">
                                  Watch Demo
                                </a>
                              </Button>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="references" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>References</CardTitle>
                    <CardDescription>Manage your professional references</CardDescription>
                  </div>
                  <Button 
                    onClick={() => {
                      if (!isEditing) setIsEditing(true);
                      addReference();
                    }} 
                    size="sm" 
                    data-testid="button-add-reference"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Reference
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {references.map((reference, index) => (
                  <div key={reference.id} className="border rounded-lg p-4 space-y-4">
                    {isEditing ? (
                      <>
                        <div className="flex justify-between items-start">
                          <div className="grid grid-cols-2 gap-4 flex-1">
                            <div>
                              <Label>Name</Label>
                              <Input
                                value={reference.name}
                                onChange={(e) => updateReference(index, 'name', e.target.value)}
                                data-testid={`input-reference-name-${index}`}
                              />
                            </div>
                            <div>
                              <Label>Title</Label>
                              <Input
                                value={reference.title}
                                onChange={(e) => updateReference(index, 'title', e.target.value)}
                                data-testid={`input-reference-title-${index}`}
                              />
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeReference(index)}
                            className="ml-4"
                            data-testid={`button-remove-reference-${index}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Company</Label>
                            <Input
                              value={reference.company}
                              onChange={(e) => updateReference(index, 'company', e.target.value)}
                              data-testid={`input-reference-company-${index}`}
                            />
                          </div>
                          <div>
                            <Label>Email</Label>
                            <Input
                              value={reference.email}
                              onChange={(e) => updateReference(index, 'email', e.target.value)}
                              data-testid={`input-reference-email-${index}`}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Phone</Label>
                            <Input
                              value={reference.phone}
                              onChange={(e) => updateReference(index, 'phone', e.target.value)}
                              data-testid={`input-reference-phone-${index}`}
                            />
                          </div>
                          <div>
                            <Label>Relationship</Label>
                            <Input
                              value={reference.relationship}
                              onChange={(e) => updateReference(index, 'relationship', e.target.value)}
                              placeholder="e.g., Former Manager, Colleague"
                              data-testid={`input-reference-relationship-${index}`}
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h4 className="font-semibold" data-testid={`text-reference-name-${index}`}>{reference.name}</h4>
                          <p className="text-primary" data-testid={`text-reference-title-${index}`}>{reference.title}</p>
                          <p className="text-muted-foreground text-sm" data-testid={`text-reference-company-${index}`}>{reference.company}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm" data-testid={`text-reference-email-${index}`}>Email: {reference.email}</p>
                          <p className="text-sm" data-testid={`text-reference-phone-${index}`}>Phone: {reference.phone}</p>
                          <p className="text-sm" data-testid={`text-reference-relationship-${index}`}>Relationship: {reference.relationship}</p>
                        </div>
                      </>
                    )}
                  </div>
                ))}
                {references.length === 0 && (
                  <p className="text-muted-foreground text-center py-8" data-testid="text-no-references">
                    No references added yet. {isEditing ? "Click 'Add Reference' to get started." : ""}
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="languages" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Languages</CardTitle>
                    <CardDescription>Manage your language skills and proficiency levels</CardDescription>
                  </div>
                  <Button 
                    onClick={() => {
                      if (!isEditing) setIsEditing(true);
                      addLanguage();
                    }} 
                    size="sm" 
                    data-testid="button-add-language"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Language
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {languages.map((language, index) => (
                  <div key={language.id} className="border rounded-lg p-4 space-y-4">
                    {isEditing ? (
                      <>
                        <div className="flex justify-between items-start">
                          <div className="grid grid-cols-2 gap-4 flex-1">
                            <div>
                              <Label>Language</Label>
                              <Input
                                value={language.language}
                                onChange={(e) => updateLanguage(index, 'language', e.target.value)}
                                placeholder="e.g., Spanish, French"
                                data-testid={`input-language-name-${index}`}
                              />
                            </div>
                            <div>
                              <Label>Proficiency Level</Label>
                              <Select 
                                value={language.proficiency} 
                                onValueChange={(value) => updateLanguage(index, 'proficiency', value)}
                              >
                                <SelectTrigger data-testid={`select-language-proficiency-${index}`}>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Beginner">Beginner</SelectItem>
                                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                                  <SelectItem value="Advanced">Advanced</SelectItem>
                                  <SelectItem value="Fluent">Fluent</SelectItem>
                                  <SelectItem value="Native">Native</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeLanguage(index)}
                            className="ml-4"
                            data-testid={`button-remove-language-${index}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div>
                          <Label>Certifications (optional)</Label>
                          <Input
                            value={language.certifications || ''}
                            onChange={(e) => updateLanguage(index, 'certifications', e.target.value)}
                            placeholder="e.g., TOEFL 110, DELF B2"
                            data-testid={`input-language-certifications-${index}`}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h4 className="font-semibold" data-testid={`text-language-name-${index}`}>{language.language}</h4>
                          <p className="text-primary" data-testid={`text-language-proficiency-${index}`}>{language.proficiency}</p>
                          {language.certifications && (
                            <p className="text-muted-foreground text-sm" data-testid={`text-language-certifications-${index}`}>
                              Certifications: {language.certifications}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
                {languages.length === 0 && (
                  <p className="text-muted-foreground text-center py-8" data-testid="text-no-languages">
                    No languages added yet. {isEditing ? "Click 'Add Language' to get started." : ""}
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="publications" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Publications</CardTitle>
                    <CardDescription>Manage your academic publications and research papers</CardDescription>
                  </div>
                  <Button 
                    onClick={() => {
                      if (!isEditing) setIsEditing(true);
                      addPublication();
                    }} 
                    size="sm" 
                    data-testid="button-add-publication"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Publication
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {publications.map((publication, index) => (
                  <div key={publication.id} className="border rounded-lg p-4 space-y-4">
                    {isEditing ? (
                      <>
                        <div className="flex justify-between items-start">
                          <div className="grid grid-cols-2 gap-4 flex-1">
                            <div>
                              <Label>Title</Label>
                              <Input
                                value={publication.title}
                                onChange={(e) => updatePublication(index, 'title', e.target.value)}
                                data-testid={`input-publication-title-${index}`}
                              />
                            </div>
                            <div>
                              <Label>Authors</Label>
                              <Input
                                value={publication.authors}
                                onChange={(e) => updatePublication(index, 'authors', e.target.value)}
                                placeholder="e.g., Smith, J., Doe, A."
                                data-testid={`input-publication-authors-${index}`}
                              />
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removePublication(index)}
                            className="ml-4"
                            data-testid={`button-remove-publication-${index}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Journal/Conference</Label>
                            <Input
                              value={publication.journal}
                              onChange={(e) => updatePublication(index, 'journal', e.target.value)}
                              data-testid={`input-publication-journal-${index}`}
                            />
                          </div>
                          <div>
                            <Label>Year</Label>
                            <Input
                              value={publication.year}
                              onChange={(e) => updatePublication(index, 'year', e.target.value)}
                              data-testid={`input-publication-year-${index}`}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>DOI (optional)</Label>
                            <Input
                              value={publication.doi || ''}
                              onChange={(e) => updatePublication(index, 'doi', e.target.value)}
                              placeholder="10.1000/182"
                              data-testid={`input-publication-doi-${index}`}
                            />
                          </div>
                          <div>
                            <Label>URL (optional)</Label>
                            <Input
                              value={publication.url || ''}
                              onChange={(e) => updatePublication(index, 'url', e.target.value)}
                              placeholder="https://..."
                              data-testid={`input-publication-url-${index}`}
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            value={publication.description}
                            onChange={(e) => updatePublication(index, 'description', e.target.value)}
                            rows={2}
                            data-testid={`input-publication-description-${index}`}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h4 className="font-semibold" data-testid={`text-publication-title-${index}`}>{publication.title}</h4>
                          <p className="text-primary" data-testid={`text-publication-authors-${index}`}>{publication.authors}</p>
                          <p className="text-muted-foreground text-sm" data-testid={`text-publication-journal-${index}`}>
                            {publication.journal} ({publication.year})
                          </p>
                        </div>
                        <p className="text-sm" data-testid={`text-publication-description-${index}`}>{publication.description}</p>
                        {(publication.doi || publication.url) && (
                          <div className="flex gap-2">
                            {publication.doi && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={`https://doi.org/${publication.doi}`} target="_blank" rel="noopener noreferrer">
                                  View DOI
                                </a>
                              </Button>
                            )}
                            {publication.url && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={publication.url} target="_blank" rel="noopener noreferrer">
                                  View Publication
                                </a>
                              </Button>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
                {publications.length === 0 && (
                  <p className="text-muted-foreground text-center py-8" data-testid="text-no-publications">
                    No publications added yet. {isEditing ? "Click 'Add Publication' to get started." : ""}
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="custom" className="space-y-6">
            <SectionManager 
              sections={customSections}
              onSectionsChange={setCustomSections}
              isEditing={isEditing}
            />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <SectionVisibilityManager 
              sectionVisibility={sectionVisibility}
              onSectionVisibilityChange={setSectionVisibility}
              isEditing={isEditing}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}