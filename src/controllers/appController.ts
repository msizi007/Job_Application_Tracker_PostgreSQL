import {
  addJob,
  deleteJob,
  getAllJobs,
  getJobById,
  updateJob,
} from "../services/appService";
import { addType } from "./../types/app.types";
import { Request, Response } from "express";

export const createAppplication = async (req: Request, res: Response) => {
  try {
    const results = await addJob(req.body);
    res.status(201).send(results);
  } catch (error) {
    res.status(400).send(`Error creating application: ${error}`);
  }
};

export const readAllApplications = async (req: Request, res: Response) => {
  try {
    const results = await getAllJobs();
    res.status(201).send(results);
  } catch (error) {
    res.status(400).send(`Error creating application: ${error}`);
  }
};

export const readApplicationById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const results = await getJobById(id);
    res.status(201).send(results);
  } catch (error) {
    res.status(400).send(`Error creating application: ${error}`);
  }
};

export const updateApplication = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const results = await updateJob(id, req.body);
    res.status(201).send(results);
  } catch (error) {
    res.status(400).send(`Error creating application: ${error}`);
  }
};


export const deleteApplication = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const results = await deleteJob(id);
    res.status(201).send(results);
  } catch (error) {
    res.status(400).send(`Error creating application: ${error}`);
  }
}