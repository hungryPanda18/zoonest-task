'use client'

import DashboardItem from "@/components/DashboardItem";
import { AcademicCapIcon, WrenchScrewdriverIcon, IdentificationIcon } from "@heroicons/react/24/outline"
import { CheckCircleIcon, FaceSmileIcon } from "@heroicons/react/24/outline";
import { CurrencyDollarIcon, ArrowTrendingUpIcon } from "@heroicons/react/24/outline";
import { ChevronDoubleUpIcon, ArrowUpIcon } from '@heroicons/react/24/solid'
import { RootState } from "../../lib/redux/store";
import Link from "next/link";
import { useSelector } from "react-redux";
import PageLayout from "@/components/PageLayout";

import { applyTheme } from '../../hooks/useApplyTheme'
export default function () {
    applyTheme()
    // const data = [
    //     {
    //         heading: 'Field Workers',
    //         count: 200,
    //         icon: 'ChatBubbleLeftRightIcon'
    //     }, 
    //     {
    //         heading: 'Managers',
    //         count: 25,
    //         icon: 'ChatBubbleLeftRightIcon'
    //     }, 
    //     {
    //         heading: 'Executive Officers',
    //         count: 3,
    //         icon: 'ChatBubbleLeftRightIcon'
    //     }
    // ]
    const {mobilebar} = useSelector((state: RootState) => state.mobilebar)
    console.log("Mobilebar", mobilebar)
    return(
        <>
        {/* <div className={`m-5  h-screen mt-20 ${mobilebar ? "max-lg:blur-sm ": " "}`}> */}
        <PageLayout >

                <h1 className=" text-2xl lg:text-4xl ">Employee Stats</h1>
            <div className="grid grid-cols-1 lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-3">
                {/* {data.map((item) => {
                    return(
                        <DashboardItem key={item.count} heading={item.heading} count={item.count} />
                    )
                })} */}
                <div className="flex flex-col border-1 bg-white border-gray-200 p-3 justify-between rounded-2xl lg:col-span-2 m-2 shadow-md">
                    <div className="bg-[#f2f4f7] w-fit p-3 rounded-lg  border-gray-200">
                        <WrenchScrewdriverIcon  className="size-8"/>
                    </div>
                    <div className="mt-4">
                        <h1 className="text-md">Field Workers</h1>
                        <div className="flex justify-between items-baseline mt-4">
                            <span className="text-4xl font-bold text-[#456fff] custom-theme">200</span>
                        {/* <span className="rounded-xl bg-[#abecca]  px-2">/24</span> */}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col border-1 bg-white border-gray-200 p-3 justify-between rounded-2xl lg:col-span-2 m-2 shadow-md">
                    <div className="bg-[#f2f4f7] w-fit p-3 rounded-lg  border-gray-200">
                        <IdentificationIcon  className="size-8"/>
                    </div>
                    <div className="mt-4">
                        <h1 className="text-md">Managers</h1>
                        <div className="flex justify-between items-baseline mt-4">
                            <span className="text-4xl font-bold text-[#456fff] custom-theme">15</span>
                        {/* <span className="rounded-xl bg-[#abecca]  px-2">/24</span> */}
                        </div>
                    </div>
                </div>


                <div className="flex flex-col border-1 bg-white border-gray-200 p-3 justify-between rounded-2xl lg:col-span-2 m-2 shadow-md">
                    <div className="bg-[#f2f4f7] w-fit p-3 rounded-lg  border-gray-200">
                        <AcademicCapIcon  className="size-8"/>
                    </div>
                    <div className="mt-4">
                        <h1 className="text-md">Executive Officers</h1>
                        <div className="flex justify-between items-baseline mt-4">
                            <span className="text-4xl font-bold text-[#456fff] custom-theme">3</span>
                        {/* <span className="rounded-xl bg-[#abecca]  px-2">/24</span> */}
                        </div>
                    </div>
                </div>


            </div>
            
            {/* <h1 className="mt-5 text-4xl p-3">Credibility</h1> */}
            

                <h1 className="text-2xl lg:text-4xl mt-5 ">Revenue Stats</h1>
            {/* <h1 className="mt-5 text-4xl">Revenue</h1> */}
            <div className=" flex flex-col md:grid md:grid-cols-6 lg:grid lg:grid-cols-6">

                <div className="flex flex-row items-center md:col-span-3 lg:col-span-3   border-1 m-2 border-gray-200 bg-white rounded-2xl p-2 shadow-md">
                    <div className="bg-[#f2f4f7] w-fit p-3 rounded-lg  border-gray-200">
                    <CurrencyDollarIcon className="size-10"/>
                    </div>
                    <div className="flex flex-row items-baseline mx-2">
                    <span className="text-2xl lg:text-3xl text-[#456fff] custom-theme font-bold">$7065</span>
                    <span className="flex items-baseline">/this month</span>
                    </div>
                </div>

                <div className="flex flex-row items-center md:col-span-3 lg:col-span-3  border-1 m-2 border-gray-200 bg-white rounded-2xl p-2 shadow-md">
                    <div className="bg-[#f2f4f7] w-fit p-3 rounded-lg  border-gray-200">
                    <ArrowUpIcon className="size-10"/>
                    </div>
                    <div>

                    <div className="flex flex-row items-baseline mx-2">
                        
                    <span className="text-2xl lg:text-3xl text-[#456fff] custom-theme font-bold">1.4%</span>
                    <span className="flex items-baseline">/this month</span>
                    </div>
                    </div>
                </div>
                {/* <div className="lg:col-start-3 m-2 lg:col-end-7 lg:row-start-1 lg:row-end-5 bg-[#f2f4f7]">
                    <div className="flex flex-row border-1 border-gray-200 p-2 rounded-2xl">
                        <div className="bg-[#f2f4f7] w-fit h-fit p-3 rounded-lg  border-gray-200">
                        <ArrowTrendingUpIcon className=" size-15 lg:size-18" />
                        </div>
                        <div className="flex flex-col mx-3">
                            <span className="">Stock Value in market</span>
                            <span className=" flex items-baseline text-[#465fff] text-2xl lg:text-9xl font-bold my-5">74$

                            <ChevronDoubleUpIcon className="size-4 text-green-400"/>
                            </span>
                            <span className="hover:text-[#456fff]">

                            <Link href="/" className=" flex flex-row">Buy stocks here</Link>
                            </span>
                        </div>
                    </div>
                    
                </div> */}

                {/* <div className="lg:col-span-3 m-2  bg-white">
                    <div className="flex flex-row border-1 border-gray-200 p-2 rounded-2xl">
                        <div className="bg-[#f2f4f7] w-fit h-fit p-3 rounded-lg  border-gray-200">
                        <ArrowTrendingUpIcon className=" size-15 lg:size-18" />
                        </div>
                        <div className="flex flex-col mx-3">
                            <span className="">Stock Value in market</span>
                            <span className=" flex items-baseline text-[#465fff] text-2xl lg:text-9xl font-bold my-5">74$

                            <ChevronDoubleUpIcon className="size-4 text-green-400"/>
                            </span>
                            <span className="hover:text-[#456fff]">

                            <Link href="/" className=" flex flex-row">Buy stocks here</Link>
                            </span>
                        </div>
                    </div>
                    
                </div> */}
            </div>
        {/* </div> */}
        </PageLayout>
        </>
    )
}