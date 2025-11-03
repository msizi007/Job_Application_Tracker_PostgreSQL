import { query } from "../config/database";
import { addType, Application, updateType } from "../types/app.types";

export async function addJob(data: addType): Promise<Application> {
  const dbResponse = await query(
    "INSERT INTO Jobs (title, company_name, applied_at) VALUES ($1, $2, $3) RETURNING *",
    [data.title, data.companyName, new Date()]
  );
  return dbResponse.rows[0];
}

export async function updateJob(
  id: number,
  data: updateType
): Promise<Application> {
  const dbResponse = await query(
    "UPDATE Jobs SET status = $1 WHERE id = $2 RETURNING *",
    [data.status, id]
  );
  return dbResponse.rows[0];
}

export async function deleteJob(id: number): Promise<Application> {
  const dbResponse = await query("DELETE FROM Jobs WHERE id = $1 RETURNING *", [
    id,
  ]);
  return dbResponse.rows[0];
}

export async function getJobById(id: number): Promise<Application> {
  const dbResponse = await query("SELECT * FROM Jobs WHERE id = $1", [id]);
  return dbResponse.rows[0];
}

export async function getAllJobs(): Promise<Application[]> {
  const dbResponse = await query("SELECT * FROM Jobs", []);
  return dbResponse.rows;
}
