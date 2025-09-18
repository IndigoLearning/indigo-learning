import { type User, type InsertUser, type PracticeSession, type InsertPracticeSession, type MathProblem, type InsertMathProblem, users, practiceSession, mathProblem } from "@shared/schema";
import { db, pool } from "./db";
import { eq } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createPracticeSession(session: InsertPracticeSession): Promise<PracticeSession>;
  getPracticeSession(id: string): Promise<PracticeSession | undefined>;
  updatePracticeSession(id: string, updates: Partial<PracticeSession>): Promise<PracticeSession | undefined>;
  
  createMathProblem(problem: InsertMathProblem): Promise<MathProblem>;
  getMathProblemsForSession(sessionId: string): Promise<MathProblem[]>;
  updateMathProblem(id: string, updates: Partial<MathProblem>): Promise<MathProblem | undefined>;
  
  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ pool, createTableIfMissing: true });
  }
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createPracticeSession(insertSession: InsertPracticeSession): Promise<PracticeSession> {
    const [session] = await db
      .insert(practiceSession)
      .values(insertSession)
      .returning();
    return session;
  }

  async getPracticeSession(id: string): Promise<PracticeSession | undefined> {
    const [session] = await db.select().from(practiceSession).where(eq(practiceSession.id, id));
    return session || undefined;
  }

  async updatePracticeSession(id: string, updates: Partial<PracticeSession>): Promise<PracticeSession | undefined> {
    const [session] = await db
      .update(practiceSession)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(practiceSession.id, id))
      .returning();
    return session || undefined;
  }

  async createMathProblem(insertProblem: InsertMathProblem): Promise<MathProblem> {
    const [problem] = await db
      .insert(mathProblem)
      .values(insertProblem)
      .returning();
    return problem;
  }

  async getMathProblemsForSession(sessionId: string): Promise<MathProblem[]> {
    const problems = await db.select().from(mathProblem).where(eq(mathProblem.sessionId, sessionId));
    return problems;
  }

  async updateMathProblem(id: string, updates: Partial<MathProblem>): Promise<MathProblem | undefined> {
    const [problem] = await db
      .update(mathProblem)
      .set(updates)
      .where(eq(mathProblem.id, id))
      .returning();
    return problem || undefined;
  }
}

export const storage = new DatabaseStorage();
