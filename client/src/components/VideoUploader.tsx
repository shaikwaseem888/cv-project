import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Video, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VideoUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  disabled?: boolean;
}

export function VideoUploader({ value, onChange, disabled }: VideoUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check if file is a video
    if (!file.type.startsWith('video/')) {
      toast({
        title: "Invalid file type",
        description: "Please select a video file",
        variant: "destructive",
      });
      return;
    }

    // Check file size (max 100MB)
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
      toast({
        title: "File too large",
        description: "Video file must be less than 100MB",
        variant: "destructive",
      });
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(0);

      // Get upload URL from backend
      const response = await fetch('/api/videos/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to get upload URL');
      }

      const { uploadURL } = await response.json();

      // Upload file to object storage
      const uploadResponse = await fetch(uploadURL, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload video');
      }

      // Extract the public URL from the upload URL
      const publicURL = uploadURL.split('?')[0]; // Remove query parameters
      onChange(publicURL);

      toast({
        title: "Video uploaded successfully",
        description: "Your video has been uploaded and is ready to use",
      });

    } catch (error) {
      console.error('Video upload error:', error);
      toast({
        title: "Upload failed",
        description: "Failed to upload video. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleRemoveVideo = () => {
    onChange('');
    toast({
      title: "Video removed",
      description: "Video has been removed from this portfolio item",
    });
  };

  return (
    <div className="space-y-3">
      <Label>Video</Label>
      
      {value ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2 p-2 border rounded-md bg-muted/30">
            <Video className="w-4 h-4 text-primary" />
            <span className="text-sm flex-1 truncate">{value}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRemoveVideo}
              disabled={disabled}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-xs text-muted-foreground">
            Video will be displayed as a link in your portfolio
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="relative">
            <Input
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              disabled={disabled || uploading}
              className="hidden"
              id="video-upload"
            />
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => document.getElementById('video-upload')?.click()}
              disabled={disabled || uploading}
            >
              <Upload className="w-4 h-4 mr-2" />
              {uploading ? `Uploading... ${uploadProgress}%` : 'Upload Video'}
            </Button>
          </div>
          <div className="text-xs text-muted-foreground">
            Supported formats: MP4, WebM, AVI. Max size: 100MB
          </div>
        </div>
      )}
      
      {uploading && (
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}
    </div>
  );
}