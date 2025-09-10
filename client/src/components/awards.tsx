import { Trophy } from "lucide-react";
import type { Award } from "@shared/schema";

interface AwardsProps {
  awards: Award[];
}

export function Awards({ awards }: AwardsProps) {
  return (
    <section className="bg-card rounded-lg shadow-md border border-border p-6">
      <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <Trophy className="text-primary h-6 w-6" />
        Awards & Recognition
      </h3>
      
      <div className="space-y-6">
        {awards?.map((award) => (
          <div 
            key={award.id} 
            className="flex gap-4 p-4 bg-muted/50 rounded-lg"
            data-testid={`award-${award.id}`}
          >
            <div className="flex-shrink-0">
              <Trophy className="w-8 h-8 text-yellow-500 mt-1" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h4 
                  className="text-xl font-semibold text-foreground"
                  data-testid={`text-award-title-${award.id}`}
                >
                  {award.title}
                </h4>
                <span 
                  className="text-sm text-muted-foreground font-medium"
                  data-testid={`text-award-year-${award.id}`}
                >
                  {award.year}
                </span>
              </div>
              <div 
                className="text-primary font-medium mb-2"
                data-testid={`text-award-organization-${award.id}`}
              >
                {award.organization}
              </div>
              <p 
                className="text-foreground leading-relaxed"
                data-testid={`text-award-description-${award.id}`}
              >
                {award.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}