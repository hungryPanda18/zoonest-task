'use client'

import Link from "next/link";
import { ChartBarSquareIcon, UserGroupIcon,  Square3Stack3DIcon, BeakerIcon } from "@heroicons/react/24/outline";
import { ChartBarIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/solid'
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { RootState } from '../lib/redux/store'
import { useSelector } from "react-redux";

export default function SideBar() {
    const pathname = usePathname()
    const selectedTheme = useSelector((state:RootState) => state.theme.selectedTheme)
    
    return(
        <aside className="h-screen w-24 flex flex-col p-4 fixed top-0 left-0 border-1 border-gray-200 ">
            <div className="flex my-4 justify-center items-center ">
                {/* <ChartBarIcon className="size-8 p-0.5 rounded-md text-white bg-[#465fff] "/> */}
                <img src="../zoonest-logo.png" className="size-10"/>
                {/* <h1 className="text-2xl font-semibold mx-2">Zoonest</h1> */}
            </div>
            <div>
                <div className="flex flex-col my-2 justify-center items-center">
                    {/* <h1 className="text-sm text-[#8e9cb3]">MENU</h1> */}
                    <div className="flex ">
                    <EllipsisHorizontalIcon className="size-6 " />
                    </div>
                    <div className="flex flex-col gap-3  text-md my-3 items-center">
                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/dashboard'&& `custom-theme text-[${selectedTheme}]` )}>
                            
                            <Link href='/dashboard' className="flex gap-2 w-full ">
                            <ChartBarSquareIcon className="size-6 icon" />
                            {/* Dashboard */}
                            </Link>

                        </div>
                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/employees'&& `custom-theme text-[${selectedTheme}]` )}>
                            <Link href='/employees' className="flex gap-2 w-full ">
                            <UserGroupIcon className="size-6 icon " />
                            {/* Employees */}
                            </Link>

                        </div>

                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/tasks'&& `custom-theme text-[${selectedTheme}]` )}>
                            <Link href='/tasks' className="flex gap-2 w-full">
                            <Square3Stack3DIcon className="size-6  icon" />
                            {/* Tasks */}
                            </Link>
                        </div>

                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/directors'&& `custom-theme text-[${selectedTheme}]` )}>
                            <Link href='/directors' className="flex gap-2 w-full">
                            <BeakerIcon className="size-6  icon" />
                            {/* Tasks */}
                            </Link>
                        </div>
                    </div>
                </div>
                
            </div>
        </aside>
    )
}