import { Play, ExternalLink, Github, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PortfolioShowcase } from "@shared/schema";

interface PortfolioShowcasesProps {
  showcases: PortfolioShowcase[];
}

export function PortfolioShowcases({ showcases }: PortfolioShowcasesProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Play className="w-4 h-4" />;
      case "demo":
        return <MonitorPlay className="w-4 h-4" />;
      default:
        return <Github className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "video":
        return "Video Demo";
      case "demo":
        return "Live Demo";
      default:
        return "Project";
    }
  };

  return (
    <section className="bg-card rounded-lg shadow-md border border-border p-6">
      <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <MonitorPlay className="text-primary h-6 w-6" />
        Portfolio Showcases
      </h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {showcases?.map((showcase) => (
          <div 
            key={showcase.id} 
            className="bg-muted/30 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            data-testid={`showcase-${showcase.id}`}
          >
            {showcase.imageUrl && (
              <img 
                src={showcase.imageUrl}
                alt={showcase.title}
                className="w-full h-48 object-cover"
                data-testid={`img-showcase-${showcase.id}`}
              />
            )}
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                  {getTypeIcon(showcase.type)}
                  {getTypeLabel(showcase.type)}
                </span>
                <span 
                  className="text-sm text-muted-foreground"
                  data-testid={`text-showcase-year-${showcase.id}`}
                >
                  {showcase.year}
                </span>
              </div>
              
              <h4 
                className="text-lg font-semibold text-foreground mb-2"
                data-testid={`text-showcase-title-${showcase.id}`}
              >
                {showcase.title}
              </h4>
              
              <p 
                className="text-muted-foreground text-sm mb-4 leading-relaxed"
                data-testid={`text-showcase-description-${showcase.id}`}
              >
                {showcase.description}
              </p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {showcase.technologies?.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded"
                    data-testid={`tech-${showcase.id}-${tech.toLowerCase()}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-2">
                {showcase.url && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    asChild
                    data-testid={`button-showcase-url-${showcase.id}`}
                  >
                    <a 
                      href={showcase.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {showcase.type === "project" ? "Code" : "View"}
                    </a>
                  </Button>
                )}
                {showcase.videoUrl && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    asChild
                    data-testid={`button-showcase-video-${showcase.id}`}
                  >
                    <a 
                      href={showcase.videoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-1"
                    >
                      <Play className="w-3 h-3" />
                      Video
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}