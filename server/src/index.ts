import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { env } from "./config/env.js";
import apiRoutes from "./routes/api.js";

const app = express();

// 1. Enable explicit CORS preflight support
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 2. Body Parser Middleware
app.use(express.json());

// 3. Mount API Routes
app.use("/api", apiRoutes);

// 4. Health Check Endpoints
const healthCheck = (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
};

app.get("/health", healthCheck);
app.get("/api/health", healthCheck);

// 5. Global Error Handler (Prevents crashes from stripping CORS headers)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Unhandled Backend Error:", err);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message || "An unexpected error occurred",
  });
});

// 6. Export app as default for Vercel Serverless Functions
export default app;

// 7. Start standalone server only when NOT running on Vercel
if (!process.env.VERCEL) {
  const PORT = Number(env.PORT) || Number(process.env.PORT) || 5000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 B2B Negotiator Server running on http://0.0.0.0:${PORT}`);
  });
}