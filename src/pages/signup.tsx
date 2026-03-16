import { useRouter } from "next/router";
import { PostData } from "./api/hello";
import { IUser } from "./api/signin";
import { FormComponent } from "./components/form";

export default function SignupPage() {
    const router = useRouter();
    const endpoint = "/api/signup";
   
    const SignupReq = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formdata = new FormData(e.target as HTMLFormElement);

        const data: IUser = {
            email: formdata.get("email") as string,
            password: formdata.get("password") as string
        };

        try {
        const res = await PostData(data, endpoint);

        if (res.ok) {
            router.push("/");
        }
        } catch (err) {
        console.error(err);
        }
    };

    return(
        <>
            <FormComponent method={SignupReq} Heading="Sign Up"/>
        </>
    )
}