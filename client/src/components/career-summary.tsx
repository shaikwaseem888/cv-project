import { User } from "lucide-react";

interface CareerSummaryProps {
  summary: string;
}

export function CareerSummary({ summary }: CareerSummaryProps) {
  const paragraphs = summary.split('\n\n').filter(p => p.trim());

  return (
    <section className="bg-card rounded-lg shadow-md border border-border p-6">
      <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <User className="text-primary h-6 w-6" />
        Career Summary
      </h3>
      <div className="prose prose-gray max-w-none" data-testid="text-career-summary">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-foreground leading-relaxed mb-4 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
