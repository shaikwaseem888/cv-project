import { useState } from "react";
import { Menu, X, User, Briefcase, Code, GraduationCap, Mail, Trophy, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SectionVisibility } from "@shared/schema";

interface NavigationProps {
  className?: string;
  sectionVisibility?: SectionVisibility;
}

export function Navigation({ className = "", sectionVisibility }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const allNavItems = [
    { id: "contact", label: "Contact", icon: Mail },
    { id: "summary", label: "Summary", icon: User },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "skills", label: "Skills", icon: Code },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "awards", label: "Awards", icon: Trophy },
    { id: "portfolio", label: "Portfolio", icon: MonitorPlay },
  ];

  // Filter navigation items based on section visibility
  const navItems = allNavItems.filter(item => 
    sectionVisibility?.[item.id as keyof SectionVisibility] !== false
  );

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border ${className}`}>
      <div className="max-w-4xl mx-auto px-6">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-center py-4">
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`nav-${item.id}`}
                >
                  <IconComponent className="h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-between py-4">
          <h2 className="font-semibold text-foreground">CV Sections</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2"
            data-testid="nav-mobile-toggle"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="py-2 space-y-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => scrollToSection(item.id)}
                    className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`nav-mobile-${item.id}`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {item.label}
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}