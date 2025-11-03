import express from "express";
import {
  createAppplication,
  updateApplication,
  deleteApplication,
  readAllApplications,
  readApplicationById,
} from "../controllers/appController";

const router = express.Router();

// routes
router.post("/applications", createAppplication);
router.get("/applications", readAllApplications);
router.get("/applications/:id", readApplicationById);
router.put("/applications/:id", updateApplication);
router.delete("/applications/:id", deleteApplication);

export default router;
