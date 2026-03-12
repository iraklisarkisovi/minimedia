import fs from "fs/promises"
import { NextApiRequest, NextApiResponse } from "next";
import path from "path";

interface IUser {
    email: string;
    password: string
}

export default async function Login(req: NextApiRequest, res: NextApiResponse) {
    try{
        const body = await req.body;
    const method = req.method;

    if(method === "POST"){
        const filePath = path.join(process.cwd(), "data", "users.json")

        const users = await fs.readFile(filePath, 'utf8');
        const ParsedData = JSON.parse(users);
    
        const UserValidation: IUser | null = ParsedData.find((user: IUser) => user.email === body.email);
        
        if(!UserValidation){
                return res.status(404).json({ message: "User not found" })

        }

        if(UserValidation.password !== body.password){
            return res.status(401).json({ message: "Password is not correct" })
        }

        return res.status(200).json({ message: "Login successful" })


        }else{
            return res.status(405).json({ message: "Method not allowed" })
        }

    }catch (error) {
        console.error("LOGIN ERROR:", error)
        return res.status(500).json({ message: "Internal Server Error" })
    }
}