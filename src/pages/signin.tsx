import { useRouter } from "next/router";
import { FormComponent } from "./components/form";
import { PostData } from "./api/hello";

const endpoint = "/api/signin"

export default function SignInPage() {
    const router = useRouter(); 


    const Login = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);

        const data = {
          email: formData.get("email") as string,
          password: formData.get("password") as string
        };

        try{
          console.log(endpoint);
          const res = await PostData(data, endpoint)

          if(res.ok){
            router.push("/");
          }
          return res;

        }catch(err){
            console.error(err)
        }
    } 

  return (
    <>
      <FormComponent method={Login} Heading="Sign In"/>
    </>
  );
}
