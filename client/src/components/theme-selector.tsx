import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Palette, Check, Loader2 } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/use-toast";
import type { ThemeId } from "@shared/schema";

export function ThemeSelector() {
  const { currentTheme, availableThemes, updateTheme, isLoading } = useTheme();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  
  const handleThemeChange = async (themeId: ThemeId) => {
    try {
      await updateTheme(themeId);
      toast({
        title: "Theme Updated",
        description: `Switched to ${availableThemes[themeId].name} theme`,
      });
      setIsOpen(false);
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Failed to update theme. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          data-testid="button-theme-selector"
        >
          <Palette className="mr-2 h-4 w-4" />
          Theme
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Choose Your CV Theme</DialogTitle>
          <DialogDescription>
            Select a theme that best represents your professional style.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
          {Object.entries(availableThemes).map(([themeId, theme]) => (
            <Card 
              key={themeId}
              className={`cursor-pointer transition-all hover:shadow-md ${
                currentTheme === themeId ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => !isLoading && handleThemeChange(themeId as ThemeId)}
              data-testid={`theme-option-${themeId}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{theme.name}</CardTitle>
                  {currentTheme === themeId && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                  {isLoading && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                </div>
                <CardDescription className="text-sm">
                  {theme.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex gap-2 mb-3">
                  <div 
                    className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: theme.primaryColor }}
                    title="Primary Color"
                  />
                  <div 
                    className="w-6 h-6 rounded-full border-2 border-gray-300"
                    style={{ backgroundColor: theme.backgroundColor }}
                    title="Background Color"
                  />
                  <div 
                    className="w-6 h-6 rounded-full border-2 border-gray-300"
                    style={{ backgroundColor: theme.cardColor }}
                    title="Card Color"
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  Preview colors shown above
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}