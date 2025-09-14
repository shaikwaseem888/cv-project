import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, index, serial, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for express-session
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for username/password authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: varchar("username").unique(),
  email: varchar("email").unique(),
  password: varchar("password"),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  resetToken: varchar("reset_token"),
  resetTokenExpires: timestamp("reset_token_expires"),
  theme: varchar("theme").default("professional").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// OTP storage for password reset
export const otpCodes = pgTable("otp_codes", {
  id: serial("id").primaryKey(),
  email: varchar("email").notNull(),
  code: varchar("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  used: boolean("used").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cvProfiles = pgTable("cv_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  fullName: text("full_name").notNull(),
  jobTitle: text("job_title").notNull(),
  tagline: text("tagline").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull(),
  linkedin: text("linkedin").notNull(),
  photoUrl: text("photo_url"),
  careerSummary: text("career_summary").notNull(),
  experiences: jsonb("experiences").notNull().$type<Experience[]>(),
  skills: jsonb("skills").notNull().$type<Skills>(),
  education: jsonb("education").notNull().$type<Education>(),
  certifications: jsonb("certifications").notNull().$type<Certification[]>(),
  awards: jsonb("awards").notNull().$type<Award[]>(),
  portfolioShowcases: jsonb("portfolio_showcases").notNull().$type<PortfolioShowcase[]>(),
  customSections: jsonb("custom_sections").notNull().default('[]').$type<CustomSection[]>(),
  sectionVisibility: jsonb("section_visibility").notNull().default('{"contact":true,"summary":true,"experience":true,"skills":true,"education":true,"awards":true,"portfolio":true,"certifications":false,"publications":false,"conferences":false,"training":false,"professionalDevelopment":false,"research":false,"patents":false,"academicProjects":false,"honors":false,"volunteer":false,"languages":false,"interests":false,"communityService":false,"leadership":false,"affiliations":false,"references":false,"testimonials":false,"militaryService":false,"internships":false,"technicalProjects":false,"careerHighlights":false,"coreCompetencies":false,"industryKnowledge":false}').$type<SectionVisibility>(),
});

export const experienceSchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  duration: z.string(), // Keep for backward compatibility
  startMonth: z.string().optional(),
  startYear: z.string().optional(),
  endMonth: z.string().optional(),
  endYear: z.string().optional(),
  currentlyWorking: z.boolean().optional(),
  achievements: z.array(z.string()),
});

export const skillsSchema = z.object({
  frontend: z.array(z.string()),
  backend: z.array(z.string()),
  devops: z.array(z.string()),
  soft: z.array(z.string()),
});

export const educationSchema = z.object({
  degree: z.string(),
  institution: z.string(),
  duration: z.string(),
  description: z.string(),
});

export const certificationSchema = z.object({
  name: z.string(),
  year: z.string(),
  icon: z.string().optional(),
});

export const awardSchema = z.object({
  id: z.string(),
  title: z.string(),
  organization: z.string(),
  year: z.string(),
  description: z.string(),
});

export const portfolioShowcaseSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  type: z.enum(["project", "video", "demo"]),
  url: z.string().optional(),
  videoUrl: z.string().optional(),
  imageUrl: z.string().optional(),
  technologies: z.array(z.string()),
  year: z.string(),
});

// Custom section content types
export const customSectionContentSchema = z.object({
  id: z.string(),
  type: z.enum(["text", "list", "experience", "project"]),
  data: z.record(z.any()), // Flexible data structure
});

export const customSectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  order: z.number(),
  content: z.array(customSectionContentSchema),
});

// Section visibility configuration
export const sectionVisibilitySchema = z.object({
  // Core sections - commonly used
  contact: z.boolean().default(true),
  summary: z.boolean().default(true),
  experience: z.boolean().default(true),
  skills: z.boolean().default(true),
  education: z.boolean().default(true),
  
  // Professional Development
  awards: z.boolean().default(true),
  portfolio: z.boolean().default(true),
  certifications: z.boolean().default(false),
  publications: z.boolean().default(false),
  conferences: z.boolean().default(false),
  training: z.boolean().default(false),
  professionalDevelopment: z.boolean().default(false),
  
  // Academic & Research
  research: z.boolean().default(false),
  patents: z.boolean().default(false),
  academicProjects: z.boolean().default(false),
  honors: z.boolean().default(false),
  
  // Personal & Community
  volunteer: z.boolean().default(false),
  languages: z.boolean().default(false),
  interests: z.boolean().default(false),
  communityService: z.boolean().default(false),
  leadership: z.boolean().default(false),
  
  // Professional Network
  affiliations: z.boolean().default(false),
  references: z.boolean().default(false),
  testimonials: z.boolean().default(false),
  
  // Additional Information
  militaryService: z.boolean().default(false),
  internships: z.boolean().default(false),
  technicalProjects: z.boolean().default(false),
  careerHighlights: z.boolean().default(false),
  coreCompetencies: z.boolean().default(false),
  industryKnowledge: z.boolean().default(false),
});

export const insertCVProfileSchema = createInsertSchema(cvProfiles, {
  experiences: z.array(experienceSchema),
  skills: skillsSchema,
  education: educationSchema,
  certifications: z.array(certificationSchema),
  awards: z.array(awardSchema),
  portfolioShowcases: z.array(portfolioShowcaseSchema),
  customSections: z.array(customSectionSchema),
  sectionVisibility: sectionVisibilitySchema,
}).omit({
  id: true,
});

export type Experience = z.infer<typeof experienceSchema>;
export type Skills = z.infer<typeof skillsSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Award = z.infer<typeof awardSchema>;
export type PortfolioShowcase = z.infer<typeof portfolioShowcaseSchema>;
export type CustomSectionContent = z.infer<typeof customSectionContentSchema>;
export type CustomSection = z.infer<typeof customSectionSchema>;
export type InsertCVProfile = z.infer<typeof insertCVProfileSchema>;
export type CVProfile = typeof cvProfiles.$inferSelect;
// Theme definitions
export const AVAILABLE_THEMES = {
  professional: {
    id: "professional",
    name: "Professional",
    description: "Clean and modern design with blue accents",
    primaryColor: "hsl(221.2, 83.2%, 53.3%)",
    backgroundColor: "hsl(210, 40%, 98%)",
    cardColor: "hsl(0, 0%, 100%)",
  },
  elegant: {
    id: "elegant",
    name: "Elegant",
    description: "Sophisticated design with purple tones",
    primaryColor: "hsl(271, 81%, 56%)",
    backgroundColor: "hsl(270, 20%, 98%)",
    cardColor: "hsl(0, 0%, 100%)",
  },
  creative: {
    id: "creative", 
    name: "Creative",
    description: "Vibrant and artistic with orange highlights",
    primaryColor: "hsl(25, 95%, 53%)",
    backgroundColor: "hsl(25, 25%, 98%)",
    cardColor: "hsl(0, 0%, 100%)",
  },
  minimal: {
    id: "minimal",
    name: "Minimal",
    description: "Simple and clean with gray tones",
    primaryColor: "hsl(200, 6%, 50%)",
    backgroundColor: "hsl(0, 0%, 98%)",
    cardColor: "hsl(0, 0%, 100%)",
  },
} as const;

export type ThemeId = keyof typeof AVAILABLE_THEMES;

export type SectionVisibility = z.infer<typeof sectionVisibilitySchema>;

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type OTPCode = typeof otpCodes.$inferSelect;
export type InsertOTPCode = typeof otpCodes.$inferInsert;
