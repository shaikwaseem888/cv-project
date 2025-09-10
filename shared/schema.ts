import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const cvProfiles = pgTable("cv_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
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
});

export const experienceSchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  duration: z.string(),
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

export const insertCVProfileSchema = createInsertSchema(cvProfiles, {
  experiences: z.array(experienceSchema),
  skills: skillsSchema,
  education: educationSchema,
  certifications: z.array(certificationSchema),
}).omit({
  id: true,
});

export type Experience = z.infer<typeof experienceSchema>;
export type Skills = z.infer<typeof skillsSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type InsertCVProfile = z.infer<typeof insertCVProfileSchema>;
export type CVProfile = typeof cvProfiles.$inferSelect;
