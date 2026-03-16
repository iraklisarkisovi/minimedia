import { useRouter } from "next/router";
import { PostData } from "./api/hello";
import { IUser } from "./api/signin";
import { FormComponent } from "./components/form";
import { useState } from "react";

export default function SignupPage() {
  const [errors, setErrors] = useState<string[]>([]);

  const router = useRouter();
  const endpoint = "/api/signup";

  const SignupReq = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formdata = new FormData(e.target as HTMLFormElement);

    const data: IUser = {
      email: formdata.get("email") as string,
      password: formdata.get("password") as string,
    };

    try {
      const res = await PostData(data, endpoint);
      const response = await res.json();
      const FilterErrors = errors.includes(response.message);
      if (!FilterErrors) {
        setErrors([response.message]);
      }
      if (res.ok) {
        router.push("/");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <FormComponent method={SignupReq} Heading="Sign Up" errors={errors} />
    </>
  );
}
