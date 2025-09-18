import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPracticeSessionSchema, insertMathProblemSchema } from "@shared/schema";
import { z } from "zod";
import { setupAuth } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes: /api/register, /api/login, /api/logout, /api/user
  setupAuth(app);

  // Create a new practice session
  app.post("/api/practice-sessions", async (req, res) => {
    try {
      const sessionData = insertPracticeSessionSchema.parse(req.body);
      const session = await storage.createPracticeSession(sessionData);
      res.json(session);
    } catch (error) {
      res.status(400).json({ message: "Invalid session data" });
    }
  });

  // Get practice session by ID
  app.get("/api/practice-sessions/:id", async (req, res) => {
    try {
      const session = await storage.getPracticeSession(req.params.id);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Update practice session
  app.patch("/api/practice-sessions/:id", async (req, res) => {
    try {
      const updates = req.body;
      const session = await storage.updatePracticeSession(req.params.id, updates);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Create a new math problem
  app.post("/api/math-problems", async (req, res) => {
    try {
      const problemData = insertMathProblemSchema.parse(req.body);
      const problem = await storage.createMathProblem(problemData);
      res.json(problem);
    } catch (error) {
      res.status(400).json({ message: "Invalid problem data" });
    }
  });

  // Get problems for a session
  app.get("/api/practice-sessions/:sessionId/problems", async (req, res) => {
    try {
      const problems = await storage.getMathProblemsForSession(req.params.sessionId);
      res.json(problems);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Update math problem (for user answers)
  app.patch("/api/math-problems/:id", async (req, res) => {
    try {
      const updates = req.body;
      const problem = await storage.updateMathProblem(req.params.id, updates);
      if (!problem) {
        return res.status(404).json({ message: "Problem not found" });
      }
      res.json(problem);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
