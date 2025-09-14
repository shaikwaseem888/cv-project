import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { SectionVisibility } from '@shared/schema';
import { 
  Mail, User, Briefcase, Code, GraduationCap, Trophy, FolderOpen,
  FileCheck, BookOpen, Presentation, BookOpenCheck, Wrench,
  FlaskConical, Award, FileText, University, 
  Heart, Languages, Coffee, Users, Crown,
  Building2, MessageSquare, Star,
  Shield, Zap, Lightbulb, Target, Brain, TrendingUp
} from 'lucide-react';

interface SectionVisibilityManagerProps {
  sectionVisibility: SectionVisibility;
  onSectionVisibilityChange: (sectionVisibility: SectionVisibility) => void;
  isEditing: boolean;
}

export function SectionVisibilityManager({ 
  sectionVisibility, 
  onSectionVisibilityChange, 
  isEditing 
}: SectionVisibilityManagerProps) {
  const sectionGroups = [
    {
      title: 'Core Sections',
      description: 'Essential CV sections that most professionals include',
      sections: [
        {
          key: 'contact' as keyof SectionVisibility,
          name: 'Contact Information',
          description: 'Email, phone, location, and social links',
          icon: Mail,
        },
        {
          key: 'summary' as keyof SectionVisibility,
          name: 'Career Summary',
          description: 'Professional overview and career highlights',
          icon: User,
        },
        {
          key: 'experience' as keyof SectionVisibility,
          name: 'Work Experience',
          description: 'Employment history and achievements',
          icon: Briefcase,
        },
        {
          key: 'skills' as keyof SectionVisibility,
          name: 'Technical Skills',
          description: 'Programming languages, tools, and technologies',
          icon: Code,
        },
        {
          key: 'education' as keyof SectionVisibility,
          name: 'Education',
          description: 'Academic background and qualifications',
          icon: GraduationCap,
        },
      ],
    },
    {
      title: 'Professional Development',
      description: 'Career advancement and professional achievements',
      sections: [
        {
          key: 'awards' as keyof SectionVisibility,
          name: 'Awards & Recognition',
          description: 'Professional achievements and accolades',
          icon: Trophy,
        },
        {
          key: 'portfolio' as keyof SectionVisibility,
          name: 'Portfolio Showcases',
          description: 'Project demonstrations and work samples',
          icon: FolderOpen,
        },
        {
          key: 'certifications' as keyof SectionVisibility,
          name: 'Certifications & Licenses',
          description: 'Professional certifications and industry licenses',
          icon: FileCheck,
        },
        {
          key: 'publications' as keyof SectionVisibility,
          name: 'Publications',
          description: 'Books, articles, papers, and written works',
          icon: BookOpen,
        },
        {
          key: 'conferences' as keyof SectionVisibility,
          name: 'Conferences & Speaking',
          description: 'Speaking engagements and conference presentations',
          icon: Presentation,
        },
        {
          key: 'training' as keyof SectionVisibility,
          name: 'Training & Workshops',
          description: 'Professional training sessions and workshops attended',
          icon: BookOpenCheck,
        },
        {
          key: 'professionalDevelopment' as keyof SectionVisibility,
          name: 'Professional Development',
          description: 'Continuous learning and skill enhancement activities',
          icon: TrendingUp,
        },
      ],
    },
    {
      title: 'Academic & Research',
      description: 'Academic achievements and research contributions',
      sections: [
        {
          key: 'research' as keyof SectionVisibility,
          name: 'Research Experience',
          description: 'Academic and professional research projects',
          icon: FlaskConical,
        },
        {
          key: 'patents' as keyof SectionVisibility,
          name: 'Patents',
          description: 'Intellectual property and patent applications',
          icon: Lightbulb,
        },
        {
          key: 'academicProjects' as keyof SectionVisibility,
          name: 'Academic Projects',
          description: 'University projects and academic work',
          icon: University,
        },
        {
          key: 'honors' as keyof SectionVisibility,
          name: 'Honors & Distinctions',
          description: 'Academic honors and special recognitions',
          icon: Award,
        },
      ],
    },
    {
      title: 'Personal & Community',
      description: 'Community involvement and personal interests',
      sections: [
        {
          key: 'volunteer' as keyof SectionVisibility,
          name: 'Volunteer Experience',
          description: 'Community service and volunteer work',
          icon: Heart,
        },
        {
          key: 'languages' as keyof SectionVisibility,
          name: 'Languages',
          description: 'Language proficiency and communication skills',
          icon: Languages,
        },
        {
          key: 'interests' as keyof SectionVisibility,
          name: 'Interests & Hobbies',
          description: 'Personal interests and recreational activities',
          icon: Coffee,
        },
        {
          key: 'communityService' as keyof SectionVisibility,
          name: 'Community Service',
          description: 'Community involvement and social contributions',
          icon: Users,
        },
        {
          key: 'leadership' as keyof SectionVisibility,
          name: 'Leadership Experience',
          description: 'Leadership roles and team management experience',
          icon: Crown,
        },
      ],
    },
    {
      title: 'Professional Network',
      description: 'Professional connections and recommendations',
      sections: [
        {
          key: 'affiliations' as keyof SectionVisibility,
          name: 'Professional Affiliations',
          description: 'Professional organizations and memberships',
          icon: Building2,
        },
        {
          key: 'references' as keyof SectionVisibility,
          name: 'References',
          description: 'Professional references and contact information',
          icon: MessageSquare,
        },
        {
          key: 'testimonials' as keyof SectionVisibility,
          name: 'Testimonials',
          description: 'Professional recommendations and endorsements',
          icon: Star,
        },
      ],
    },
    {
      title: 'Additional Information',
      description: 'Specialized experience and unique qualifications',
      sections: [
        {
          key: 'militaryService' as keyof SectionVisibility,
          name: 'Military Service',
          description: 'Military experience and service record',
          icon: Shield,
        },
        {
          key: 'internships' as keyof SectionVisibility,
          name: 'Internships',
          description: 'Internship experiences and training programs',
          icon: Zap,
        },
        {
          key: 'technicalProjects' as keyof SectionVisibility,
          name: 'Technical Projects',
          description: 'Software projects and technical implementations',
          icon: Wrench,
        },
        {
          key: 'careerHighlights' as keyof SectionVisibility,
          name: 'Career Highlights',
          description: 'Key career milestones and achievements',
          icon: Target,
        },
        {
          key: 'coreCompetencies' as keyof SectionVisibility,
          name: 'Core Competencies',
          description: 'Key skills and areas of expertise',
          icon: Brain,
        },
        {
          key: 'industryKnowledge' as keyof SectionVisibility,
          name: 'Industry Knowledge',
          description: 'Specialized industry experience and insights',
          icon: FileText,
        },
      ],
    },
  ];

  const handleToggle = (sectionKey: keyof SectionVisibility, checked: boolean) => {
    onSectionVisibilityChange({
      ...sectionVisibility,
      [sectionKey]: checked,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary">
          Section Visibility
        </CardTitle>
        <CardDescription>
          Control which sections appear on your CV. Disabled sections will be hidden from both the CV display and navigation.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {sectionGroups.map((group, groupIndex) => (
          <div key={group.title} className="space-y-4">
            <div className="border-b border-border pb-2">
              <h3 className="text-lg font-semibold text-primary">
                {group.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {group.description}
              </p>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
              {group.sections.map((section) => {
                const Icon = section.icon;
                return (
                  <div
                    key={section.key}
                    className="flex items-start space-x-3 p-3 border border-border rounded-lg hover:bg-muted/30 transition-colors"
                    data-testid={`section-toggle-${section.key}`}
                  >
                    <div className="flex-shrink-0">
                      <Icon className="h-4 w-4 text-primary mt-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 pr-2">
                          <Label 
                            htmlFor={`toggle-${section.key}`}
                            className="text-sm font-medium cursor-pointer leading-tight"
                          >
                            {section.name}
                          </Label>
                          <p className="text-xs text-muted-foreground mt-1 leading-tight">
                            {section.description}
                          </p>
                        </div>
                        <Switch
                          id={`toggle-${section.key}`}
                          checked={sectionVisibility[section.key]}
                          onCheckedChange={(checked) => handleToggle(section.key, checked)}
                          disabled={!isEditing}
                          data-testid={`switch-${section.key}`}
                          className="ml-2"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        
        {!isEditing && (
          <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
            <p>Switch to edit mode to modify section visibility settings.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}