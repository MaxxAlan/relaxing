import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  const candidate = error as { statusCode?: unknown; message?: unknown; code?: unknown };
  const statusCode =
    typeof candidate?.statusCode === "number" &&
    candidate.statusCode >= 400 &&
    candidate.statusCode <= 599
      ? candidate.statusCode
      : 500;

  const safeMessage =
    statusCode >= 500
      ? "Internal server error"
      : typeof candidate?.message === "string"
        ? candidate.message
        : "Request failed";

  response.status(statusCode).json({
    error: {
      code: typeof candidate?.code === "string" ? candidate.code : "INTERNAL_ERROR",
      message: safeMessage,
    },
  });
};
