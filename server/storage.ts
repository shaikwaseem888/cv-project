import {
  users,
  cvProfiles,
  otpCodes,
  type User,
  type InsertUser,
  type CVProfile,
  type InsertCVProfile,
  type OTPCode,
  type InsertOTPCode,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gt } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUserPassword(id: string, hashedPassword: string): Promise<void>;
  createOTP(email: string, code: string): Promise<void>;
  verifyOTP(email: string, code: string): Promise<boolean>;
  markOTPAsUsed(email: string, code: string): Promise<void>;
  // CV operations
  getCVProfile(id: string): Promise<CVProfile | undefined>;
  getAllCVProfiles(): Promise<CVProfile[]>;
  getCVProfileByUserId(userId: string): Promise<CVProfile | undefined>;
  createCVProfile(profile: InsertCVProfile & { id?: string }): Promise<CVProfile>;
  updateCVProfile(id: string, profile: Partial<InsertCVProfile>): Promise<CVProfile | undefined>;
  deleteCVProfile(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUserPassword(id: string, hashedPassword: string): Promise<void> {
    await db.update(users)
      .set({ password: hashedPassword, updatedAt: new Date() })
      .where(eq(users.id, id));
  }

  async createOTP(email: string, code: string): Promise<void> {
    // First, expire any existing OTPs for this email
    await db.update(otpCodes)
      .set({ used: true })
      .where(eq(otpCodes.email, email));
    
    // Create new OTP
    await db.insert(otpCodes).values({
      email,
      code,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
    });
  }

  async verifyOTP(email: string, code: string): Promise<boolean> {
    const [otp] = await db
      .select()
      .from(otpCodes)
      .where(
        and(
          eq(otpCodes.email, email),
          eq(otpCodes.code, code),
          eq(otpCodes.used, false),
          gt(otpCodes.expiresAt, new Date())
        )
      );
    return !!otp;
  }

  async markOTPAsUsed(email: string, code: string): Promise<void> {
    await db
      .update(otpCodes)
      .set({ used: true })
      .where(
        and(
          eq(otpCodes.email, email),
          eq(otpCodes.code, code)
        )
      );
  }

  // CV operations
  constructor() {
    this.initializeSampleData();
    this.initializeDefaultUser();
  }

  private async initializeSampleData() {
    // Get the default user
    const defaultUser = await this.getUserByUsername("shaikwaseem888");
    if (!defaultUser) return;

    // Check if user already has a profile
    const existing = await this.getCVProfileByUserId(defaultUser.id);
    if (existing) return;

    // Create sample profile linked to user
    const sampleProfile = {
      userId: defaultUser.id,
      fullName: "John Anderson",
      jobTitle: "Senior Software Engineer",
      tagline: "Passionate full-stack developer with 8+ years of experience building scalable web applications and leading development teams.",
      email: "john.anderson@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      linkedin: "john-anderson",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
      careerSummary: "Results-driven Senior Software Engineer with over 8 years of experience in full-stack web development, specializing in React, Node.js, and cloud technologies. Proven track record of leading cross-functional teams to deliver high-quality software solutions that drive business growth and improve user experience.\n\nExpert in designing and implementing scalable architectures, with extensive experience in microservices, DevOps practices, and agile methodologies. Passionate about mentoring junior developers and staying current with emerging technologies to deliver innovative solutions.\n\nStrong background in e-commerce platforms, fintech applications, and SaaS products, with a focus on performance optimization, security best practices, and user-centered design principles.",
      experiences: [
        {
          id: "exp1",
          title: "Senior Software Engineer",
          company: "TechCorp Solutions",
          duration: "2022 - Present",
          achievements: [
            "Led a team of 6 developers to rebuild the core e-commerce platform, resulting in 40% performance improvement",
            "Implemented microservices architecture reducing deployment time by 60% and improving system reliability",
            "Mentored 4 junior developers and established code review processes improving code quality metrics by 35%"
          ]
        },
        {
          id: "exp2",
          title: "Full Stack Developer",
          company: "InnovateTech Inc.",
          duration: "2019 - 2022",
          achievements: [
            "Developed and launched 3 SaaS products serving over 10,000 active users",
            "Built responsive web applications using React, Redux, and Node.js with 99.9% uptime",
            "Integrated payment systems and third-party APIs, increasing revenue by 25%"
          ]
        },
        {
          id: "exp3",
          title: "Software Developer",
          company: "StartupHub Technologies",
          duration: "2017 - 2019",
          achievements: [
            "Contributed to MVP development for fintech startup, helping secure $2M in Series A funding",
            "Optimized database queries and implemented caching strategies, reducing load times by 50%",
            "Collaborated with designers and product managers in agile environment"
          ]
        }
      ],
      skills: {
        frontend: ["React", "TypeScript", "Next.js", "Vue.js", "Tailwind CSS", "Redux"],
        backend: ["Node.js", "Express.js", "Python", "PostgreSQL", "MongoDB", "Redis"],
        devops: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Git"],
        soft: ["Team Leadership", "Project Management", "Mentoring", "Problem Solving", "Communication", "Agile/Scrum"]
      },
      education: {
        degree: "Bachelor of Science in Computer Science",
        institution: "University of California, Berkeley",
        duration: "2013 - 2017",
        description: "Graduated Magna Cum Laude with focus on Software Engineering and Database Systems"
      },
      certifications: [
        {
          name: "AWS Solutions Architect",
          year: "2023",
          icon: "aws"
        },
        {
          name: "Certified Scrum Master",
          year: "2022",
          icon: "certificate"
        }
      ],
      awards: [
        {
          id: "award1",
          title: "Best Innovation Award",
          organization: "TechCorp Solutions",
          year: "2023",
          description: "Recognized for leading the development of an AI-powered customer service platform that reduced response time by 70%"
        },
        {
          id: "award2",
          title: "Employee of the Year",
          organization: "InnovateTech Inc.",
          year: "2021",
          description: "Outstanding performance in delivering multiple high-impact projects and mentoring team members"
        }
      ],
      portfolioShowcases: [
        {
          id: "portfolio1",
          title: "E-Commerce Platform Redesign",
          description: "Complete redesign and rebuild of a multi-million dollar e-commerce platform serving 100K+ users daily",
          type: "project" as const,
          url: "https://github.com/example/ecommerce-platform",
          imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
          technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
          year: "2023"
        },
        {
          id: "portfolio2",
          title: "AI-Powered Analytics Dashboard",
          description: "Real-time analytics dashboard with machine learning insights for business intelligence",
          type: "demo" as const,
          url: "https://demo.analytics-dashboard.com",
          videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
          technologies: ["Vue.js", "Python", "TensorFlow", "MongoDB", "Kubernetes"],
          year: "2022"
        },
        {
          id: "portfolio3",
          title: "Mobile Banking App Demo",
          description: "Secure mobile banking application with biometric authentication and real-time notifications",
          type: "video" as const,
          videoUrl: "https://www.youtube.com/watch?v=example",
          imageUrl: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
          technologies: ["React Native", "Firebase", "Node.js", "Express"],
          year: "2021"
        }
      ]
    };
    
    await this.createCVProfile(sampleProfile);
  }

  private async initializeDefaultUser() {
    // Check if default user exists
    const existing = await this.getUserByUsername("shaikwaseem888");
    if (existing) return;

    // Import hash function from auth.ts (we'll need to create this user with hashed password)
    const { hashPassword } = await import("./auth");
    const hashedPassword = await hashPassword("Arwa@5813");

    // Create default user
    await this.createUser({
      username: "shaikwaseem888",
      email: "shaikwaseem888@gmail.com",
      password: hashedPassword,
      firstName: "Shaik",
      lastName: "Waseem",
    });
  }

  async getCVProfile(id: string): Promise<CVProfile | undefined> {
    const [profile] = await db.select().from(cvProfiles).where(eq(cvProfiles.id, id));
    return profile;
  }

  async getCVProfileByUserId(userId: string): Promise<CVProfile | undefined> {
    const [profile] = await db.select().from(cvProfiles).where(eq(cvProfiles.userId, userId));
    return profile;
  }

  async getAllCVProfiles(): Promise<CVProfile[]> {
    return await db.select().from(cvProfiles);
  }

  async createCVProfile(insertProfile: InsertCVProfile & { id?: string }): Promise<CVProfile> {
    const [profile] = await db
      .insert(cvProfiles)
      .values(insertProfile)
      .returning();
    return profile;
  }

  async updateCVProfile(id: string, updates: Partial<InsertCVProfile>): Promise<CVProfile | undefined> {
    const [updated] = await db
      .update(cvProfiles)
      .set(updates)
      .where(eq(cvProfiles.id, id))
      .returning();
    return updated;
  }

  async deleteCVProfile(id: string): Promise<boolean> {
    const result = await db.delete(cvProfiles).where(eq(cvProfiles.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
}

export const storage = new DatabaseStorage();
