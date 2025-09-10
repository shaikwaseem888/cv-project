import { Briefcase, CheckCircle } from "lucide-react";
import type { Experience } from "@shared/schema";

interface WorkExperienceProps {
  experiences: Experience[];
}

export function WorkExperience({ experiences }: WorkExperienceProps) {
  return (
    <section className="bg-card rounded-lg shadow-md border border-border p-6">
      <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <Briefcase className="text-primary h-6 w-6" />
        Work Experience
      </h3>
      
      <div className="space-y-8">
        {experiences.map((experience, index) => (
          <div 
            key={experience.id} 
            className="timeline-item"
            data-testid={`experience-${experience.id}`}
          >
            <div className="timeline-line flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-3 h-3 rounded-full bg-primary-foreground"></div>
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h4 
                    className="text-xl font-semibold text-foreground"
                    data-testid={`text-title-${experience.id}`}
                  >
                    {experience.title}
                  </h4>
                  <span 
                    className="text-sm text-muted-foreground font-medium"
                    data-testid={`text-duration-${experience.id}`}
                  >
                    {experience.duration}
                  </span>
                </div>
                <div 
                  className="text-primary font-medium mb-3"
                  data-testid={`text-company-${experience.id}`}
                >
                  {experience.company}
                </div>
                <ul className="space-y-2 text-foreground">
                  {experience.achievements.map((achievement, achievementIndex) => (
                    <li 
                      key={achievementIndex} 
                      className="flex items-start gap-2"
                      data-testid={`achievement-${experience.id}-${achievementIndex}`}
                    >
                      <CheckCircle className="text-primary text-sm mt-1 flex-shrink-0 w-4 h-4" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
