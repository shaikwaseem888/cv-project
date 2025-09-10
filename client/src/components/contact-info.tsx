import { Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import type { CVProfile } from "@shared/schema";

interface ContactInfoProps {
  profile: CVProfile;
}

export function ContactInfo({ profile }: ContactInfoProps) {
  return (
    <section className="bg-card rounded-lg shadow-md border border-border p-6">
      <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <Mail className="text-primary h-6 w-6" />
        Contact Information
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        <a 
          href={`mailto:${profile.email}`}
          className="contact-item flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors cursor-pointer"
          data-testid="contact-email"
        >
          <Mail className="text-primary w-5 h-5" />
          <div className="min-w-0 flex-1">
            <div className="text-sm text-muted-foreground">Email</div>
            <div className="font-medium text-nowrap overflow-hidden text-ellipsis">{profile.email}</div>
          </div>
        </a>
        <a 
          href={`tel:${profile.phone}`}
          className="contact-item flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors cursor-pointer"
          data-testid="contact-phone"
        >
          <Phone className="text-primary w-5 h-5" />
          <div className="min-w-0 flex-1">
            <div className="text-sm text-muted-foreground">Phone</div>
            <div className="font-medium text-nowrap overflow-hidden text-ellipsis">{profile.phone}</div>
          </div>
        </a>
        <div 
          className="contact-item flex items-center gap-3 p-3 rounded-md"
          data-testid="contact-location"
        >
          <MapPin className="text-primary w-5 h-5" />
          <div className="min-w-0 flex-1">
            <div className="text-sm text-muted-foreground">Location</div>
            <div className="font-medium text-nowrap overflow-hidden text-ellipsis">{profile.location}</div>
          </div>
        </div>
        <a 
          href={`https://linkedin.com/in/${profile.linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors cursor-pointer"
          data-testid="contact-linkedin"
        >
          <FaLinkedin className="text-primary w-5 h-5" />
          <div className="min-w-0 flex-1">
            <div className="text-sm text-muted-foreground">LinkedIn</div>
            <div className="font-medium text-nowrap overflow-hidden text-ellipsis">{profile.linkedin}</div>
          </div>
        </a>
      </div>
    </section>
  );
}
