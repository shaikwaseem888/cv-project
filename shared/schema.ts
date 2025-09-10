import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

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
  awards: jsonb("awards").notNull().$type<Award[]>(),
  portfolioShowcases: jsonb("portfolio_showcases").notNull().$type<PortfolioShowcase[]>(),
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

export const insertCVProfileSchema = createInsertSchema(cvProfiles, {
  experiences: z.array(experienceSchema),
  skills: skillsSchema,
  education: educationSchema,
  certifications: z.array(certificationSchema),
  awards: z.array(awardSchema),
  portfolioShowcases: z.array(portfolioShowcaseSchema),
}).omit({
  id: true,
});

export type Experience = z.infer<typeof experienceSchema>;
export type Skills = z.infer<typeof skillsSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Award = z.infer<typeof awardSchema>;
export type PortfolioShowcase = z.infer<typeof portfolioShowcaseSchema>;
export type InsertCVProfile = z.infer<typeof insertCVProfileSchema>;
export type CVProfile = typeof cvProfiles.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
