require("dotenv").config();
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const connectDB = require("../src/config/db");

// Connect DB before tests
beforeAll(async () => {
  await connectDB();
});

// Close DB after tests
afterAll(async () => {
  await mongoose.connection.close();
});

describe("Task API", () => {

  it("should create a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ title: "Test Task" });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it("should get all tasks", async () => {
    const res = await request(app)
      .get("/api/tasks")
      .expect(200);   // important shortcut

    expect(res.body.success).toBe(true);
  });

});