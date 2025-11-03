import { Pool } from "pg";
import dotenv from "dotenv";

// setup
dotenv.config();

export const db = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || "5432"),
});

export const query = (text: string, params: any) => db.query(text, params);

export async function testDB() {
  try {
    const client = await db.connect();
    console.info("Connected to database sucessfully");
    client.release();
  } catch (error) {
    console.error("Error connecting to database", error);
    process.exit(1);
  }
}
