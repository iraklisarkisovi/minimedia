import { GetServerSidePropsContext } from "next";
import { cookies } from "next/headers"
import { useRouter } from "next/router";

export const getServerSideProps = async (context: GetServerSidePropsContext) => {
    const CookieStore = context.req.cookies.token;
    const Router = useRouter();
    
    if(!CookieStore){
        Router.push('/signin');
    } else {    
        console.log('welcome')
    }

}