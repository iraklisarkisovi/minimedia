import { useRouter } from "next/router";
import { FormComponent } from "./components/form";
import { PostData } from "./api/hello";
import { useState } from "react";

const endpoint = "/api/signin";

export default function SignInPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  const Login = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const data = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    try {
      console.log(endpoint);
      const res = await PostData(data, endpoint);
      const response = await res.json();
      const FilterErrors = errors.includes(response.message);
      if (!FilterErrors) {
        setErrors([response.message]);
      }
      if (res.ok) {
        router.push("/");
      }
      console.log(errors);

      return res;
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <FormComponent method={Login} Heading="Sign In" errors={errors} />
    </>
  );
}
