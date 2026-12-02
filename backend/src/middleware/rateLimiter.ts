import rateLimit from "express-rate-limit";
import { env } from "#src/lib/env.js";
import type { Request, Response, NextFunction } from "express";

const isTest = env.NODE_ENV === "test";
const attemptLimitAuth = 5;
const attemptLimitBase = 100;

const skip = (_req: Request, _res: Response, next: NextFunction) => next();

const createLimiter = (max: number) =>
  isTest
    ? skip
    : rateLimit({
        windowMs: 60 * 1000,
        max,
        standardHeaders: true,
        legacyHeaders: false,
        message: { error: "Too many requests. Please try again later." },
      });

export const authLimiter = createLimiter(attemptLimitAuth);
export const generalLimiter = createLimiter(attemptLimitBase);
