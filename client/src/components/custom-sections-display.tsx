import { CustomSection, CustomSectionContent } from '@shared/schema';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building, Calendar, ExternalLink } from 'lucide-react';

interface CustomSectionsDisplayProps {
  sections: CustomSection[];
}

export function CustomSectionsDisplay({ sections }: CustomSectionsDisplayProps) {
  if (!sections || sections.length === 0) {
    return null;
  }

  // Sort sections by order
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  const renderContent = (content: CustomSectionContent) => {
    const { type, data } = content;

    switch (type) {
      case 'text':
        return (
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {data.content}
            </p>
          </div>
        );

      case 'list':
        return (
          <ul className="space-y-2">
            {data.items?.map((item: string, index: number) => (
              <li key={index} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0 mt-2"></span>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        );

      case 'experience':
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-medium text-foreground">{data.title}</h4>
              {data.company && (
                <>
                  <span className="text-muted-foreground">•</span>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Building className="h-4 w-4" />
                    <span>{data.company}</span>
                  </div>
                </>
              )}
            </div>
            
            {data.duration && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{data.duration}</span>
              </div>
            )}
            
            {data.description && (
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {data.description}
              </p>
            )}
          </div>
        );

      case 'project':
        return (
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{data.title}</h4>
                {data.description && (
                  <p className="text-muted-foreground leading-relaxed mt-2 whitespace-pre-line">
                    {data.description}
                  </p>
                )}
              </div>
              {data.url && (
                <a
                  href={data.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:text-primary/80 text-sm no-print"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>View</span>
                </a>
              )}
            </div>
            
            {data.technologies && (
              <div className="flex flex-wrap gap-1">
                {data.technologies.split(',').map((tech: string, index: number) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tech.trim()}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {sortedSections.map((section) => (
        <section key={section.id} id={`custom-${section.id}`}>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-primary">
                {section.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {section.content.map((content) => (
                <div key={content.id} className="border-b border-border/50 last:border-b-0 pb-6 last:pb-0">
                  {renderContent(content)}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      ))}
    </>
  );
}