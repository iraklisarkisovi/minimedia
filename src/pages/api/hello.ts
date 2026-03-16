import { IUser } from "./signin"

export const PostData = async (data: IUser, Epoint: string | undefined) => {
  const res = await fetch(`${Epoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data), 
  })  
  console.log(Epoint);
  return res;
} 
