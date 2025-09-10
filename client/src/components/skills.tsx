import { Code } from "lucide-react";
import type { Skills as SkillsType } from "@shared/schema";

interface SkillsProps {
  skills: SkillsType;
}

export function Skills({ skills }: SkillsProps) {
  const skillCategories = [
    { title: "Frontend Technologies", skills: skills.frontend, type: "technical" },
    { title: "Backend Technologies", skills: skills.backend, type: "technical" },
    { title: "Cloud & DevOps", skills: skills.devops, type: "technical" },
    { title: "Soft Skills", skills: skills.soft, type: "soft" },
  ];

  return (
    <section className="bg-card rounded-lg shadow-md border border-border p-6">
      <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <Code className="text-primary h-6 w-6" />
        Skills & Technologies
      </h3>
      
      <div className="space-y-6">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h4 className="text-lg font-medium text-foreground mb-3">
              {category.title}
            </h4>
            <div 
              className="flex flex-wrap gap-2"
              data-testid={`skills-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className={`skill-tag px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 hover:transform hover:-translate-y-0.5 hover:shadow-md ${
                    category.type === "technical"
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                  data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
