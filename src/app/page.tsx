import PageLayout from "@/components/PageLayout";
import { ChartBarIcon } from "@heroicons/react/24/solid";

export default function Home() {
  return (
    // <div className="flex  justify-center items-center h-screen mt-20">
      // <PageLayout>
        <div className="flex justify-center items-center  h-screen">

        <div className="flex my-4 items-center justify-center">
                {/* <ChartBarIcon className="size-15 p-0.5 rounded-md text-white bg-[#465fff] "/> */}
                <img src="../zoonest-logo.png" className="h-16 w-16" alt="logo"/>
                <h1 className="text-5xl font-semibold mx-2 text-[#456fff] custom-theme" >Zoonest</h1>
            </div>
        </div>
            // </PageLayout>
        
    // </div>
  );
}
