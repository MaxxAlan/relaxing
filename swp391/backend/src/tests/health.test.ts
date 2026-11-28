import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";

describe("GET /api/v1/health", () => {
  it("returns a healthy API response", async () => {
    const response = await request(createApp()).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      data: {
        status: "ok",
        service: "swp391-api",
      },
    });
  });

  it("returns a structured 404 for unknown routes", async () => {
    const response = await request(createApp()).get("/api/v1/not-a-route");

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("ROUTE_NOT_FOUND");
  });
});
