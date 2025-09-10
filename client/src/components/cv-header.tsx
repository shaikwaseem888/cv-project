import type { CVProfile } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { LogIn, UserPlus, Share2, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface CVHeaderProps {
  profile: CVProfile & { ownerUsername?: string };
}

export function CVHeader({ profile }: CVHeaderProps) {
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  
  // Check if the current user is viewing their own CV
  const isOwner = isAuthenticated && user && profile.userId === (user as any)?.id;
  
  // Generate shareable URL
  const shareableUrl = profile.ownerUsername 
    ? `${window.location.origin}/${profile.ownerUsername}`
    : window.location.href;
    
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "CV URL copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Could not copy URL to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <header className="bg-card shadow-sm border-b border-border print:shadow-none">
      {/* Top Bar - Authentication or Share */}
      <div className="bg-primary/5 border-b border-border print:hidden">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <div className="flex justify-end items-center gap-3">
            {/* Share CV Button */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={copyToClipboard}
              data-testid="button-share-cv"
            >
              {copied ? (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share CV
                </>
              )}
            </Button>
            
            {/* Authentication buttons for non-owners */}
            {!isOwner && (
              <>
                <Button 
                  variant="outline" 
                  size="sm" 
                  asChild
                  data-testid="button-login"
                >
                  <a href="/auth">
                    <LogIn className="mr-2 h-4 w-4" />
                    Login
                  </a>
                </Button>
                <Button 
                  size="sm" 
                  asChild
                  data-testid="button-signup"
                >
                  <a href="/auth">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Sign Up
                  </a>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Professional Photo */}
          {profile.photoUrl && (
            <img 
              src={profile.photoUrl}
              alt={`${profile.fullName} - Professional Photo`}
              className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 shadow-lg"
              data-testid="img-profile-photo"
            />
          )}
          
          <div className="text-center md:text-left flex-1">
            <h1 
              className="text-4xl font-bold text-foreground mb-2"
              data-testid="text-full-name"
            >
              {profile.fullName}
            </h1>
            <h2 
              className="text-xl text-primary font-medium mb-4"
              data-testid="text-job-title"
            >
              {profile.jobTitle}
            </h2>
            <p 
              className="text-muted-foreground text-lg max-w-2xl"
              data-testid="text-tagline"
            >
              {profile.tagline}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
