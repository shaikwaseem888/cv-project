import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { SectionVisibility } from '@shared/schema';
import { Mail, User, Briefcase, Code, GraduationCap, Trophy, FolderOpen } from 'lucide-react';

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
  const sections = [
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
      name: 'Education & Certifications',
      description: 'Academic background and professional certifications',
      icon: GraduationCap,
    },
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
      <CardContent className="space-y-6">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div
              key={section.key}
              className="flex items-start space-x-4 p-4 border border-border rounded-lg"
              data-testid={`section-toggle-${section.key}`}
            >
              <div className="flex-shrink-0">
                <Icon className="h-5 w-5 text-primary mt-1" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div>
                    <Label 
                      htmlFor={`toggle-${section.key}`}
                      className="text-base font-medium cursor-pointer"
                    >
                      {section.name}
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {section.description}
                    </p>
                  </div>
                  <Switch
                    id={`toggle-${section.key}`}
                    checked={sectionVisibility[section.key]}
                    onCheckedChange={(checked) => handleToggle(section.key, checked)}
                    disabled={!isEditing}
                    data-testid={`switch-${section.key}`}
                  />
                </div>
              </div>
            </div>
          );
        })}
        
        {!isEditing && (
          <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
            <p>Switch to edit mode to modify section visibility settings.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}