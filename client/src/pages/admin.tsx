import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Edit, Save, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { CVProfile, InsertCVProfile } from "@shared/schema";

export default function AdminPage() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<InsertCVProfile>>({});

  const { data: profile, isLoading } = useQuery<CVProfile>({
    queryKey: ["/api/cv-profiles/default-profile"],
  });

  const updateMutation = useMutation({
    mutationFn: (updates: Partial<InsertCVProfile>) =>
      apiRequest("/api/cv-profiles/default-profile", {
        method: "PATCH",
        body: JSON.stringify(updates),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cv-profiles/default-profile"] });
      setIsEditing(false);
      toast({
        title: "Success!",
        description: "Your CV has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update CV. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (profile && isEditing) {
      setFormData({
        fullName: profile.fullName,
        jobTitle: profile.jobTitle,
        tagline: profile.tagline,
        email: profile.email,
        phone: profile.phone,
        location: profile.location,
        linkedin: profile.linkedin,
        photoUrl: profile.photoUrl || "",
        careerSummary: profile.careerSummary,
      });
    }
  }, [profile, isEditing]);

  const handleSave = () => {
    updateMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading CV data...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Failed to load CV profile</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">CV Administration</h1>
            <p className="text-muted-foreground">Update your CV information here</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" asChild data-testid="button-back-to-cv">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to CV
              </Link>
            </Button>
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} data-testid="button-edit">
                <Edit className="mr-2 h-4 w-4" />
                Edit CV
              </Button>
            ) : (
              <Button 
                onClick={handleSave} 
                disabled={updateMutation.isPending}
                data-testid="button-save"
              >
                <Save className="mr-2 h-4 w-4" />
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Update your basic personal and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="fullName"
                      value={formData.fullName || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      data-testid="input-full-name"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-full-name">
                      {profile.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="jobTitle">Job Title</Label>
                  {isEditing ? (
                    <Input
                      id="jobTitle"
                      value={formData.jobTitle || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
                      data-testid="input-job-title"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-job-title">
                      {profile.jobTitle}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor="tagline">Professional Tagline</Label>
                {isEditing ? (
                  <Textarea
                    id="tagline"
                    value={formData.tagline || ""}
                    onChange={(e) => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
                    rows={2}
                    data-testid="input-tagline"
                  />
                ) : (
                  <p className="text-foreground" data-testid="text-tagline">
                    {profile.tagline}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={formData.email || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      data-testid="input-email"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-email">
                      {profile.email}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      value={formData.phone || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      data-testid="input-phone"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-phone">
                      {profile.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  {isEditing ? (
                    <Input
                      id="location"
                      value={formData.location || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      data-testid="input-location"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-location">
                      {profile.location}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="linkedin">LinkedIn Username</Label>
                  {isEditing ? (
                    <Input
                      id="linkedin"
                      value={formData.linkedin || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, linkedin: e.target.value }))}
                      data-testid="input-linkedin"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-linkedin">
                      {profile.linkedin}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="photoUrl">Photo URL</Label>
                {isEditing ? (
                  <Input
                    id="photoUrl"
                    value={formData.photoUrl || ""}
                    onChange={(e) => setFormData(prev => ({ ...prev, photoUrl: e.target.value }))}
                    placeholder="https://example.com/photo.jpg"
                    data-testid="input-photo-url"
                  />
                ) : (
                  <p className="text-foreground font-medium" data-testid="text-photo-url">
                    {profile.photoUrl || "No photo URL set"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Career Summary</CardTitle>
              <CardDescription>
                Your professional summary and key achievements
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <Textarea
                  value={formData.careerSummary || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, careerSummary: e.target.value }))}
                  rows={8}
                  data-testid="input-career-summary"
                />
              ) : (
                <div className="prose prose-gray max-w-none" data-testid="text-career-summary">
                  {profile.careerSummary.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-foreground leading-relaxed mb-4 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Advanced Sections</CardTitle>
              <CardDescription>
                Work experience, skills, education, awards, and portfolio items require more complex editing. 
                These features are coming soon!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium">Work Experience</h4>
                  <p className="text-sm text-muted-foreground">{profile.experiences?.length || 0} items</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium">Skills</h4>
                  <p className="text-sm text-muted-foreground">4 categories</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium">Awards</h4>
                  <p className="text-sm text-muted-foreground">{profile.awards?.length || 0} items</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium">Portfolio</h4>
                  <p className="text-sm text-muted-foreground">{profile.portfolioShowcases?.length || 0} items</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}