import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User as SelectUser } from "@shared/schema";
import { RedisStore } from "connect-redis";
import { Redis } from "ioredis";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

declare global {
  namespace Express {
    interface User extends SelectUser {}
  }
}

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

export async function setupAuth(app: Express) {
  // Security middleware
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false
  }));

  app.use(cors({
    origin: process.env.NODE_ENV === "production" 
      ? ["https://nextplayfantasyai.com", "https://www.nextplayfantasyai.com"] 
      : ["http://localhost:5000"],
    credentials: true
  }));

  // Rate limiting - more lenient for development
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: process.env.NODE_ENV === "production" ? 100 : 1000, // More lenient for development
    message: "Too many requests from this IP",
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use(limiter);

  // Auth rate limiting
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5, // limit each IP to 5 auth requests per windowMs
    skipSuccessfulRequests: true,
  });

  // Use MemoryStore for development, Redis for production
  let sessionStore;
  if (process.env.NODE_ENV === "production" && process.env.REDIS_URL) {
    const redis = new Redis(process.env.REDIS_URL);
    sessionStore = new RedisStore({ client: redis });
  } else {
    // Fallback to memory store for development
    const { default: memorystore } = await import("memorystore");
    const MemoryStore = memorystore(session);
    sessionStore = new MemoryStore({ checkPeriod: 86400000 });
  }

  const sessionSettings: session.SessionOptions = {
    store: sessionStore,
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
    },
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      // Allow login with either username or email
      const user = await storage.getUserByUsernameOrEmail(username);
      if (!user || !(await comparePasswords(password, user.password))) {
        return done(null, false);
      } else {
        return done(null, user);
      }
    }),
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: string, done) => {
    const user = await storage.getUser(id);
    done(null, user);
  });

  // Support both old and new endpoints for compatibility
  app.post("/api/register", authLimiter, async (req, res, next) => {
    try {
      const { username, email, password } = req.body;
      
      if (!username || !email || !password) {
        return res.status(400).json({ message: "Username, email, and password are required" });
      }

      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const user = await storage.createUser({
        username,
        email,
        password: await hashPassword(password),
        firstName: req.body.firstName || null,
        lastName: req.body.lastName || null,
        profileImageUrl: null,
      });

      req.login(user, (err) => {
        if (err) return next(err);
        // Set secure cookie in production
        const isProd = process.env.NODE_ENV === 'production';
        res.cookie('np_auth', req.sessionID, {
          httpOnly: true,
          sameSite: 'lax',
          secure: isProd,
          maxAge: 7 * 24 * 3600 * 1000
        });
        res.status(201).json(user);
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });

  // Add /api/auth/signup endpoint to match frontend
  app.post("/api/auth/signup", authLimiter, async (req, res, next) => {
    try {
      const { username, email, password } = req.body;
      
      if (!username || !email || !password) {
        return res.status(400).json({ message: "Username, email, and password are required" });
      }

      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const user = await storage.createUser({
        username,
        email,
        password: await hashPassword(password),
        firstName: req.body.firstName || null,
        lastName: req.body.lastName || null,
        profileImageUrl: null,
      });

      req.login(user, (err) => {
        if (err) return next(err);
        // Set secure cookie in production
        const isProd = process.env.NODE_ENV === 'production';
        res.cookie('np_auth', req.sessionID, {
          httpOnly: true,
          sameSite: 'lax',
          secure: isProd,
          maxAge: 7 * 24 * 3600 * 1000
        });
        res.status(201).json(user);
      });
    } catch (error: any) {
      console.error("Signup error details:", error);
      console.error("Error stack:", error?.stack);
      const errorMessage = error?.message || "Signup failed";
      res.status(500).json({ message: errorMessage });
    }
  });

  app.post("/api/login", authLimiter, (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        console.error("Login error:", err);
        return res.status(500).json({ message: "Authentication error" });
      }
      if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      req.login(user, (err) => {
        if (err) {
          console.error("Login session error:", err);
          return res.status(500).json({ message: "Session error" });
        }
        // Set secure cookie in production
        const isProd = process.env.NODE_ENV === 'production';
        res.cookie('np_auth', req.sessionID, {
          httpOnly: true,
          sameSite: 'lax',
          secure: isProd,
          maxAge: 7 * 24 * 3600 * 1000
        });
        return res.status(200).json(user);
      });
    })(req, res, next);
  });

  // Add /api/auth/login endpoint to match frontend
  app.post("/api/auth/login", authLimiter, (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        console.error("Auth login error:", err);
        return res.status(500).json({ message: "Authentication error" });
      }
      if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      req.login(user, (err) => {
        if (err) {
          console.error("Auth login session error:", err);
          return res.status(500).json({ message: "Session error" });
        }
        // Set secure cookie in production
        const isProd = process.env.NODE_ENV === 'production';
        res.cookie('np_auth', req.sessionID, {
          httpOnly: true,
          sameSite: 'lax',
          secure: isProd,
          maxAge: 7 * 24 * 3600 * 1000
        });
        return res.status(200).json(user);
      });
    })(req, res, next);
  });

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    res.json(req.user);
  });

  // Add /api/auth/user endpoint to match frontend
  app.get("/api/auth/user", (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    res.json(req.user);
  });
}