'use client'

import { useEffect, useRef } from "react";

import Link from "next/link";
import { ChartBarSquareIcon, UserGroupIcon, IdentificationIcon, Square3Stack3DIcon } from "@heroicons/react/24/outline";
import { ChartBarIcon } from '@heroicons/react/24/solid'
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { RootState } from '../lib/redux/store'
import { useSelector } from "react-redux";


type Mobilebar = {
    isOpen: boolean,
    onClose: () => void
}

export default function MobileBar({isOpen, onClose} : Mobilebar) {
    const pathname = usePathname()
    const selectedTheme = useSelector((state:RootState) => state.theme.selectedTheme)
    const mobilebarRef = useRef<HTMLBaseElement>(null);
    
        useEffect(() => {
            function handleClickOutside(event: MouseEvent) {
                if(mobilebarRef.current && !mobilebarRef.current.contains(event.target as Node)) {
                    onClose()
                }   
            }
    
            if(isOpen){
                document.addEventListener('mousedown',handleClickOutside)
            }
            
            return () => {
                document.removeEventListener('mousedown',handleClickOutside)
    
            }
        }, [isOpen])
    
        // if(!isOpen) {
        //     return null
        // }
    
    return(
        <aside ref={mobilebarRef} className="h-screen w-64 flex flex-col p-4 fixed top-0 border-1 border-gray-200 z-40 bg-white overflow-auto">
            <div className="flex my-4 items-center ">
                <ChartBarIcon className="size-8 p-0.5 rounded-md text-white bg-[#465fff] "/>
                <h1 className={`text-2xl font-semibold mx-2 ${selectedTheme}`}>Zoonest</h1>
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
                        {/* <div className="flex flex-row hover:bg-[#f2f4f7]  rounded-lg p-2 gap-2 items-center">
                            <CheckIcon className="size-6  icon" />
                            <Link href='/dashboard' className=" ">Attendance</Link>

                        </div> */}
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

                        

                    {/* <Link href='/guidelines' className="hover:bg-white hover:text-black rounded-lg p-2">Guidelines</Link> */}
                  
                    </div>
                </div>
                
            </div>
        </aside>
    )
}