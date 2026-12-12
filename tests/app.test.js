const request = require("supertest");
const app = require("../app");

describe("Application Tests", () => {
  test("Home endpoint should return 200", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe(
      "Welcome to AWS DevOps CI/CD Project - Version 2!",
    );
  });

  test("Health endpoint should return healthy status", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("healthy");
  });

  test("Invalid endpoint should return 404", async () => {
    const response = await request(app).get("/invalid");

    expect(response.statusCode).toBe(404);
  });
});
