import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../types/user.types";
import { findUserByEmail } from "../services/userService";
import { log } from "node:console";

interface JwtPayload {
  userId: number;
  email: string;
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      console.log(req.headers);
      token = req.headers.authorization.split(" ")[1];
    } catch (error) {
      log("fail");
    }
  }
};
