import express from "express";
import { MongoClient } from "mongodb";

const port = Number(process.env.PORT || 5000);
const client = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017", {
  serverSelectionTimeoutMS: 5000,
});
const database = client.db(process.env.MONGODB_DB || "auranex");
const messages = database.collection("contactMessages");
const origins = (process.env.FRONTEND_ORIGIN || "")
  .split(",").map((origin) => origin.trim()).filter(Boolean);
const projects = new Set(["Custom software", "Business automation", "E-commerce platform", "Integrations and APIs", "Something else"]);
const budgets = new Set(["Under $5,000", "$5,000 – $15,000", "$15,000 – $40,000", "$40,000+", "Not sure yet"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const app = express();
app.disable("x-powered-by");
app.use("/api", (request, response, next) => {
  const origin = request.get("Origin");
  if (origin && origins.includes(origin)) {
    response.vary("Origin");
    response.set("Access-Control-Allow-Origin", origin);
    response.set("Access-Control-Allow-Headers", "Content-Type");
    response.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    if (request.method === "OPTIONS") return response.sendStatus(204);
  }
  next();
});
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", async (_request, response) => {
  try {
    await database.command({ ping: 1 });
    response.json({ status: "ok" });
  } catch {
    response.status(503).json({ status: "unavailable" });
  }
});

app.post("/api/contact", async (request, response) => {
  const field = (key) => typeof request.body?.[key] === "string" ? request.body[key].trim() : "";
  const name = field("name");
  const email = field("email");
  const projectType = field("project");
  const budget = field("budget");
  const message = field("message");

  if (name.length < 2 || name.length > 120 || email.length > 254 || !emailPattern.test(email) ||
      !projects.has(projectType) || !budgets.has(budget) || message.length < 20 || message.length > 5000) {
    return response.status(400).json({ error: "Check your contact details and project information." });
  }

  try {
    await messages.insertOne({ name, email, projectType, budget, message, createdAt: new Date() });
    response.status(201).json({ status: "received" });
  } catch (error) {
    console.error("Could not save enquiry:", error.name);
    response.status(503).json({ error: "The enquiry could not be saved. Please try again." });
  }
});

app.use("/api", (_request, response) => response.status(404).json({ error: "Not found." }));
app.use((error, _request, response, _next) => {
  if (error.type === "entity.too.large") return response.status(413).json({ error: "Request is too large." });
  if (error.type === "entity.parse.failed") return response.status(400).json({ error: "Invalid JSON." });
  console.error("Request failed:", error.name);
  response.status(500).json({ error: "Something went wrong." });
});

const server = app.listen(port, () => console.log(`Auranex API listening on port ${port}`));
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => server.close(() => { void client.close(); }));
}
