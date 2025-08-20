'use client'

import Link from "next/link";
import { ChartBarSquareIcon, UserGroupIcon,  Square3Stack3DIcon, IdentificationIcon } from "@heroicons/react/24/outline";
import { ChartBarIcon } from '@heroicons/react/24/solid'
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { themeActions } from "@/lib/redux/themeSlice";
import { RootState } from '../lib/redux/store'

type Sidebar = {
    isOpen: boolean,
    onClose: () => void
}

export default function SideBar({isOpen, onClose}: Sidebar) {
    const pathname = usePathname()
    const selectedTheme = useSelector((state:RootState) => state.theme.selectedTheme)
    // const sidebarRef = useRef<HTMLBaseElement>(null);

    // useEffect(() => {
    //     function handleClickOutside(event: MouseEvent) {
    //         if(sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
    //             onClose()
    //         }   
    //     }

    //     if(isOpen){
    //         document.addEventListener('mousedown',handleClickOutside)
    //     }
        
    //     return () => {
    //         document.removeEventListener('mousedown',handleClickOutside)

    //     }
    // }, [isOpen, onClose])

    // if(!isOpen) {
    //     return null
    // }
    
    return(
        <aside  className="h-screen w-72 flex flex-col p-4 fixed top-0 left-0 border-1 border-gray-200 overflow-auto">
            <div className="flex my-4 items-center ">
                {/* <ChartBarIcon className="size-8 p-0.5 rounded-md text-white bg-[#465fff] "/> */}
                <img src="../zoonest-logo.png" className="size-10"/>
                <h1 className={`text-2xl font-semibold mx-2 text-[${selectedTheme}] custom-theme`}>Zoonest</h1>
            </div>
            <div>
                <div className="flex flex-col my-2 ">
                    <h1 className="text-sm text-[#8e9cb3]">MENU</h1>
                    <div className="flex flex-col gap-3 pl-2 text-md my-3 ">
                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/dashboard'&& `custom-theme text-[${selectedTheme}]` )}>
                            
                            <Link href='/dashboard' className="flex gap-2 w-full ">
                            <ChartBarSquareIcon className="size-6 icon" />
                            Dashboard
                            </Link>

                        </div>


                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/employees'&& `custom-theme text-[${selectedTheme}]` )}>
                            <Link href='/employees' className="flex gap-2 w-full ">
                            <UserGroupIcon className="size-6 icon " />
                            Employees
                            </Link>

                        </div>

                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/tasks'&& `custom-theme text-[${selectedTheme}]` )}>
                            <Link href='/tasks' className="flex gap-2 w-full">
                            <Square3Stack3DIcon className="size-6  icon" />
                            Tasks
                            </Link>
                        </div>

                        <div className={clsx("flex flex-row hover:bg-[#f2f4f7] rounded-lg p-2 gap-2 items-center ",pathname === '/directors'&& `custom-theme text-[${selectedTheme}]` )}>
                            <Link href='/directors' className="flex gap-2 w-full">
                            <IdentificationIcon className="size-6  icon" />
                            Directors
                            </Link>
                        </div>
                        
                    </div>
                </div>
                
            </div>
        </aside>
    )
}