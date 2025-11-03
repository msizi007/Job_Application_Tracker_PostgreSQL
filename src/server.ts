// imports
import express from "express";
import { db, query, testDB } from "./config/database";
import dotenv from "dotenv";
import appRouter from "./routes/appRouter";

// setup
const app = express();
const PORT = process.env.PORT || 8000;

// middleware
app.use(express.json());
app.use("/api", appRouter);

// run

async function startDatabase() {
  await testDB();
  app.listen(PORT, () => {
    console.log(`Server is running: http://localhost:${PORT}`);
  });
}

app.get("/", async (req, res) => {
  const dbResponse = await query("SELECT * FROM Jobs", []);
  res.send(dbResponse.rows);
});

startDatabase();
