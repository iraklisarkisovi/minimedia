export default function Home() {

  const Login = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const req = {
      email: formData.get("email"),
      password: formData.get("password")
    }
    try{
      const res = await fetch("/api/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
      });
      return res;
    }catch(err){
      console.error(err)
    }
 
  }

  return (
    <>
      <div className="w-full h-screen flex items-center justify-center">
        <form onSubmit={(e) => Login(e)} className="text-black h-[200px] bg-gray-300 w-[300px] h-auto px-[20px] py-[30px] rounded-2xl flex flex-col items-left justify-center gap-5">
            <h1 className="text-4xl">Login</h1>
          <div>
            <label htmlFor="">Email: </label>
            <input name="email" type="text" className="p-[10px] w-full bg-gray-400 outline-0 rounded-2xl"/>
          </div>
          <div className="">
            <label htmlFor="">password: </label>
            <input name="password" type="password" className="p-[10px] w-full bg-gray-400 outline-0 rounded-2xl"/>
          </div>
          <button className="px-[20px] py-[10px] text-white w-full bg-gray-600 rounded-xl hover:bg-gray-500 cursor-pointer">Submit</button>
        </form>
      </div>
    </>
  );
}
