import { eq, and, gt } from "drizzle-orm";
import { db } from "./db";
import { users, cvProfiles, otpCodes, sectionVisibilitySchema } from "@shared/schema";
import type { User, CVProfile, InsertUser, InsertCVProfile, SectionVisibility } from "@shared/schema";

// Helper function to ensure section visibility has all required fields with defaults
function mergeSectionVisibilityDefaults(sectionVisibility: any): SectionVisibility {
  const defaults = sectionVisibilitySchema.parse({});
  return { ...defaults, ...sectionVisibility };
}

// Helper function to normalize CV profile with proper section visibility defaults
function normalizeCVProfile(profile: CVProfile): CVProfile {
  return {
    ...profile,
    sectionVisibility: mergeSectionVisibilityDefaults(profile.sectionVisibility || {}),
  };
}

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUserPassword(id: string, hashedPassword: string): Promise<void>;
  updateUserTheme(id: string, theme: string): Promise<void>;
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

  async updateUserTheme(id: string, theme: string): Promise<void> {
    await db.update(users)
      .set({ theme, updatedAt: new Date() })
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

  // CV operations - no initialization of sample data

  async getCVProfile(id: string): Promise<CVProfile | undefined> {
    const [profile] = await db.select().from(cvProfiles).where(eq(cvProfiles.id, id));
    return profile ? normalizeCVProfile(profile) : undefined;
  }

  async getCVProfileByUserId(userId: string): Promise<CVProfile | undefined> {
    const [profile] = await db.select().from(cvProfiles).where(eq(cvProfiles.userId, userId));
    return profile ? normalizeCVProfile(profile) : undefined;
  }

  async getAllCVProfiles(): Promise<CVProfile[]> {
    const profiles = await db.select().from(cvProfiles);
    return profiles.map(normalizeCVProfile);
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
    return updated ? normalizeCVProfile(updated) : undefined;
  }

  async deleteCVProfile(id: string): Promise<boolean> {
    const result = await db.delete(cvProfiles).where(eq(cvProfiles.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
}

export const storage = new DatabaseStorage();