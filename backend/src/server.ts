import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testConnection } from "./config/database";
import folderRoutes from "./routes/folderRoutes";
import documentRoutes from "./routes/documentRoutes";
import searchRoutes from "./routes/searchRoute";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/folders", folderRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/list", searchRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Document Management API is running" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    console.error("Server error:", err);
    res.status(500).json({ error: "Internal server error" });
  },
);

// Start server
const startServer = async () => {
  const dbConnected = await testConnection();

  if (!dbConnected) {
    console.error(" Server starting without database connection");
    console.error("Please configure your database settings in .env file");
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
