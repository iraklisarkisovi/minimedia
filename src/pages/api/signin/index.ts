import fs from "fs/promises";
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";  
import bcrypt from "bcrypt";


export const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export interface IUser {
  email: string;
  password: string;
}

export default async function Login(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const body = req.body;

  const filePath = path.join(process.cwd(), "data", "users.json");
  const usersData = await fs.readFile(filePath, "utf8");
  const users: IUser[] = JSON.parse(usersData);

  const user = users.find((u) => u.email === body.email);

  if (!user) return res.status(404).json({ message: "User not found" });

  const RevealPassword = await bcrypt.compare(body.password, user.password);

  if (RevealPassword ===  false)
    return res.status(401).json({ message: "Password not correct" });

  const token = jwt.sign({ email: user.email }, JWT_SECRET, { expiresIn: "1h" });

  res.setHeader("Set-Cookie", serialize("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60, 
    path: "/",      
  }));

  return res.status(200).json({ message: "Login successful" });
}