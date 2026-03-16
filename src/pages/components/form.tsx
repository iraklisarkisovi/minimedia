import Link from "next/link";

export function FormComponent({
  method,
  Heading,
  errors,
}: {
  method: (e: React.FormEvent<HTMLFormElement>) => void;
  Heading: "Sign In" | "Sign Up";
  errors: string[];
}) {
  return (
    <>
      <div className="w-full h-screen flex items-center justify-center">
        <form
          onSubmit={(e) => method(e)}
          className="text-black h-[200px] bg-gray-300 w-[300px] h-auto px-[20px] py-[30px] rounded-2xl flex flex-col items-left justify-center gap-5"
        >
          <div>
            <h1 className="text-4xl">{Heading}</h1>
            <label htmlFor="">Email: </label>
            <input
              name="email"
              type="text"
              className="p-[10px] w-full bg-gray-400 outline-0 rounded-2xl"
            />
          </div>
          <div className="">
            <label htmlFor="">password: </label>
            <input
              name="password"
              type="password"
              className="p-[10px] w-full bg-gray-400 outline-0 rounded-2xl"
            />
          </div>
          <Link href={Heading === "Sign In" ? "/signup" : "/signin"}>
            {Heading === "Sign In"
              ? "Create your account"
              : "Sign in existing account"}
          </Link>
          <button className="px-[20px] py-[10px] text-white w-full bg-gray-600 rounded-xl hover:bg-gray-500 cursor-pointer">
            Submit
          </button>
        </form>
      </div>
      {errors?.map((err: string, index: number) => (
        <div className="fixed bottom-5 right-5 flex flex-col gap-2">
          {errors.map((err, index) => (
            <div
              key={index}
              className={`${err === "Login successful" ? "bg-green-500" : "bg-red-500"} text-white px-4 py-2 rounded-lg shadow`}
            >
              {err}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
