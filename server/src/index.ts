import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { env } from "./config/env";
import apiRoutes from "./routes/api";

const app = express();

// 1. Configure CORS for cross-origin requests
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 2. Parse JSON bodies
app.use(express.json());

// 3. Root Endpoint (for quick browser checks)
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "B2B Negotiator API is live on Vercel Serverless!" });
});

// 4. Health Check Endpoints
const healthCheck = (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
};

app.get("/health", healthCheck);
app.get("/api/health", healthCheck);

// 5. Mount API Routes
app.use("/api", apiRoutes);

// 6. Global Error Handler (Guarantees CORS headers even on 500 errors)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Unhandled Backend Error:", err);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message || "An unexpected error occurred",
  });
});

// 7. Export default app for Vercel Serverless Function entry point
export default app;

// 8. Start standalone HTTP server only when running locally (not on Vercel)
if (!process.env.VERCEL) {
  const PORT = Number(env?.PORT) || Number(process.env.PORT) || 5000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 B2B Negotiator Server running on http://0.0.0.0:${PORT}`);
  });
}