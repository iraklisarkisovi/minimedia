import { GetServerSidePropsContext } from "next";
import { useRouter } from "next/router";

export default function Home() { 
  return (
    <>
          <div className="w-full h-screen flex items-center justify-center">
            <h1>Welcome to main content page!</h1>
          </div>
    </>
  );
}

export const getServerSideProps = async (context: GetServerSidePropsContext) => {
    const CookieStore = context.req.cookies.token;
    
    if (!CookieStore) {
        return {
          redirect: {
            destination: "/signin",
            permanent: false,
          },
        };
      }

    return {
      props: {},
    };

}
