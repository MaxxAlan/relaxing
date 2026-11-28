import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { healthRouter } from "./routes/health.routes.js";

export const createApp = () => {
  const app = express();
  const allowedOrigins = env.CORS_ORIGIN.split(",").map((origin) => origin.trim());

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: allowedOrigins,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/v1/health", (_request, response) => {
    response.status(200).json({
      data: {
        status: "ok",
        service: "swp391-api",
      },
    });
  });

  app.use("/api/v1/health-check", healthRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
