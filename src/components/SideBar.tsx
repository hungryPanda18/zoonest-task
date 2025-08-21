'use client'

import Link from "next/link";
import { ChartBarSquareIcon, UserGroupIcon,  Square3Stack3DIcon, IdentificationIcon,EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
import { ChartBarIcon } from '@heroicons/react/24/solid'
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { themeActions } from "@/lib/redux/themeSlice";
import { RootState } from '../lib/redux/store'
import NavBarItem from "./NavBarItem";

type Sidebar = {
    isOpen: boolean,
    onClose: () => void
}

export default function SideBar() {
    const pathname = usePathname()
    const selectedTheme = useSelector((state:RootState) => state.theme.selectedTheme)
    const sidebar = useSelector((state:RootState) => state.sidebar.sidebar)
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
        <aside  className={`h-screen ${sidebar ? 'w-64': 'w-20'} flex flex-col p-2 fixed top-0 left-0 border-1 border-gray-200 overflow-auto`}>
            <div className="flex my-4 justify-center">
                {/* <ChartBarIcon className="size-8 p-0.5 rounded-md text-white bg-[#465fff] "/> */}
                <img src="../zoonest-logo.png" className="size-8"/>
                {sidebar && <h1 className={`text-4xl font-semibold mx-1 text-[${selectedTheme}] custom-theme`}>Zoonest</h1>}

            </div>
            <div>
                <div className="flex flex-col my-2 ">
                    {sidebar ?

                        <h1 className="text-sm ml-2 text-[#8e9cb3]">MENU</h1>:
                        <div className="flex ml-4">
                    <EllipsisHorizontalIcon className="size-6 " />
                    </div>

                        
                    }
                    <div className="flex flex-col gap-3 pl-2 text-md my-3 ">

                        <NavBarItem icon={ChartBarSquareIcon} pathname="/dashboard" name="Dashboard"/>
                        <NavBarItem icon={UserGroupIcon} pathname="/employees" name="Employees"/>
                        <NavBarItem icon={Square3Stack3DIcon} pathname="/tasks" name="Tasks"/>
                        <NavBarItem icon={IdentificationIcon} pathname="/directors" name="Directors"/>

                        
                    </div>
                </div>
                
            </div>
        </aside>
    )
}