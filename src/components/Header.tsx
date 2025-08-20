'use client'

import { useDispatch, useSelector } from "react-redux";
import { sidebarAction } from "@/lib/redux/toggleSlice";
import { mobilebarAction } from "@/lib/redux/toggleMSlice";
import { profilebarAction } from "@/lib/redux/toggleProfileSlice";
import { toggleThemebarAction } from "@/lib/redux/toggleTheme";
import { themeActions } from "@/lib/redux/themeSlice";
import { RootState } from "../lib/redux/store"

import { Bars3CenterLeftIcon } from "@heroicons/react/24/outline";
// import { ChartBarIcon } from "@heroicons/react/24/solid";
import { 
    UserCircleIcon, 
    MoonIcon, 
    BellIcon, 
    MagnifyingGlassIcon, 
    EllipsisHorizontalIcon, 
    XMarkIcon,
} from "@heroicons/react/24/outline";

import { BeakerIcon } from "@heroicons/react/24/solid";
import { useEffect, useRef } from "react";


export default function Header() {
    const dispatch = useDispatch()
    const themeRef = useRef<HTMLDivElement|null>(null);
    const { profilebar } = useSelector((state: RootState) => state.profilebar)
    const { mobilebar } = useSelector((state: RootState) => state.mobilebar)
    const { themebar } = useSelector((state: RootState) => state.themebar)
    const selectedTheme = useSelector((state: RootState) => state.theme.selectedTheme)
    function onClose() {
        dispatch(toggleThemebarAction.toggleTheme())
    }

   
        useEffect(() => {
            function handleClickOutside(event: MouseEvent) {
                if(themeRef.current && !themeRef.current.contains(event.target as Node)) {
                    onClose()
                }   
            }
    
            if(themebar){
                document.addEventListener('mousedown',handleClickOutside)
            }
            
            return () => {
                document.removeEventListener('mousedown',handleClickOutside)
    
            }
        }, [onClose])
    
        // if(!themebar) {
        //     return null
        // }
    console.log("Theme bar is ", themebar)
    const toggleSidebar = () => {
        dispatch(sidebarAction.toggleSidebar())
    }
    const toggleMobilebar = () => {
        dispatch(mobilebarAction.toggleMobilebar())
        console.log("mobile bar toggled")
    }
    const toggleProfilebar = () => {
        dispatch(profilebarAction.toggleprofilebar())
    }
    const toggleTheme = () => {
        dispatch(toggleThemebarAction.toggleTheme())
    }


    return (

        <header className="flex flex-row justify-between w-full fixed border-b-1 border-gray-200 bg-white  z-50 overflow-x-hidden">
            <div className="flex flex-col w-full">
                <div className="flex justify-between">

                    <div className="flex flex-row  gap-4 items-center m-4">
                        <div className="border-1 border-gray-200 rounded-lg">
                            <div className="hidden lg:block">
                                <button onClick={toggleSidebar}>
                                    <Bars3CenterLeftIcon className="size-10 p-2 icon" />
                                </button>
                            </div>
                            <div className={`lg:hidden ${mobilebar ? "hidden" : 'block'}`}>
                                <button onClick={toggleMobilebar}>
                                    <Bars3CenterLeftIcon className="size-10 p-2 icon" />
                                </button>
                            </div>
                            <div className={`lg:hidden ${mobilebar ? "block" : 'hidden'}`}>
                                <button>
                                    <XMarkIcon className="size-10 p-2 icon" />
                                </button>
                            </div>
                        </div>
                        <div className="hidden rounded-lg border-gray-200 border-1 p-2   lg:flex">
                            <MagnifyingGlassIcon className="size-5 icon" />
                            <input type="text" placeholder=" Search" className=" mx-2 focus:outline-none " />
                        </div>
                    </div>
                    <div className="lg:flex flex-row m-4 lg:fixed right-0 gap-4 items-center hidden">

                        {themebar && 
                        <div ref={themeRef} className="flex flex-row border-1 rounded-xl px-2 border-gray-200 bg-gray-200">
                            <button onClick={() => {dispatch(themeActions.changeTheme("#456fff"))}}>
                            <BeakerIcon className={`size-8 rounded-3xl border-1 bg-[#456fff] ${selectedTheme === "#456fff" && "border-3"} text-white border-black p-2 mx-1  icon`} />
                            </button >
                            <button onClick={() => {dispatch(themeActions.changeTheme("#32a852"))}}>
                            <BeakerIcon className={`size-8 rounded-3xl border-1 bg-[#32a852] ${selectedTheme === "#32a852" && "border-3"} text-white border-black p-2 mx-1  icon`} />
                            </button>
                            <button onClick={() => {dispatch(themeActions.changeTheme("#27F5B0"))}}>
                            <BeakerIcon className={`size-8 rounded-3xl border-1 bg-[#27F5B0] ${selectedTheme === "#27F5B0" && "border-3"} text-white border-black p-2 mx-1  icon`} />
                            </button>

                        </div>}
                        <button onClick={toggleTheme}>

                            <BeakerIcon className="size-10 rounded-3xl border-1 border-gray-200 p-2 mx-1 hover:text-black icon" />
                        </button>
                        <BellIcon className="size-10 rounded-3xl   border-1 border-gray-200 p-2 hover:text-black icon" />
                        <UserCircleIcon className="size-10 rounded-3xl   border-1 border-gray-200 p-2 hover:text-black icon" />
                        {/* <h1>Username</h1> */}
                    </div>

                    <div className="flex m-4 lg:hidden items-center">
                        {/* <ChartBarIcon className="size-8 p-0.5 text-white bg-[#456fff] rounded-lg" /> */}
                        <img src="../zoonest-logo.png" className="size-8" />
                        <span className="text-3xl pl-2 font-semibold text-[#456fff] custom-theme">Zoonest</span>
                    </div>
                    {/* <button onClick={() => dispatch(themeActions.changeTheme("#32a852"))}>
                        Green
                    </button>
                    <button onClick={() => dispatch(themeActions.changeTheme("blue"))}>
                        blue
                    </button> */}
                    <div className="lg:hidden m-4">
                        <button onClick={toggleProfilebar}>

                            <EllipsisHorizontalIcon className={`size-10   ${profilebar ? "bg-[#f2f4f7] rounded-xl" : " "}`} />
                        </button>
                        {/* Hello */}
                    </div>
                </div>

                {profilebar &&
                    <div className="flex w-full border-1 border-gray-200 lg:hidden">
                        <div className="flex flex-row p-2 m-2 w-full justify-between">
                            {/* <div className="flex flex-row"> */}
                                <div className="flex flex-row">
                                    <button onClick={() => {dispatch(themeActions.changeTheme("#456fff"))}}>
                                    <BeakerIcon className={`size-10 rounded-3xl border-1 bg-[#456fff] ${selectedTheme === "#456fff" && "border-3"} text-white border-black p-2 mx-1`} />
                                    </button>
                                    <button onClick={() => {dispatch(themeActions.changeTheme("#32a852"))}}>
                                    <BeakerIcon className={`size-10 rounded-3xl border-1 bg-[#32a852] ${selectedTheme === "#32a852" && "border-3"} text-white border-black p-2 mx-1`} />
                                    </button>
                                    <button onClick={() => {dispatch(themeActions.changeTheme("#27F5B0"))}}>
                                    <BeakerIcon className={`size-10 rounded-3xl border-1 bg-[#27F5B0] ${selectedTheme === "#27F5B0" && "border-3"} text-white border-black p-2 mx-1`} />
                                    </button>
                                </div>
                            {/* </div> */}
                            <div className="flex items-center">
                                <BellIcon className="size-10 rounded-3xl border-1 border-gray-200 p-2 mx-1 hover:text-black icon" />
                                <p className="mx-2">Username</p>
                            </div>
                        </div>
                    </div>}

            </div>

        </header>

    )
}