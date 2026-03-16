import fs from "fs/promises";
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";
import { IUser, JWT_SECRET } from "../signin";
import { serialize } from "cookie";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"

export default async function signup(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method not allowed" });
    }

    const body:IUser = req.body;
    const hashedPassword = await bcrypt.hash(body.password, 10); 
    body.password = hashedPassword;
    const filePath = path.join(process.cwd(), "data", "users.json");

    const data = await fs.readFile(filePath, "utf8");
    const users: IUser[] = JSON.parse(data);

    const existingUser = users.find((u) => u.email === body.email);

    if (existingUser) {
      return res.status(400).json({
        message: "User with this email already exists",
      });
    }

    users.push(body);

    await fs.writeFile(filePath, JSON.stringify(users, null, 2));

    const token = jwt.sign(
      { email: body.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.setHeader(
      "Set-Cookie",
      serialize("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60,
        path: "/",
      })
    );

    return res.status(200).json({ message: "Successfully registered!" });

  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
}