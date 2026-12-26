import express from "express";
import type { Router } from "express";

/** Create an independent Express router for the application's auth mount path. */
export function createAuthRouter(): Router {
  return express.Router();
}
