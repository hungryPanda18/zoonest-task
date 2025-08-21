'use client'
import { ReactNode, useEffect, useState } from "react"
import { Provider, useSelector, useDispatch } from "react-redux"
import store from '../lib/redux/store'
import { RootState } from "../lib/redux/store"

import SideBar from "./SideBar"
import MobileBar from './MobileBar'
import Header from "./Header"
import MiniSideBar from "./MiniSidebar"
import {sidebarAction} from "../lib/redux/toggleSlice"
import {mobilebarAction} from "../lib/redux/toggleMSlice"

import { applyTheme } from '../hooks/useApplyTheme'
import Modal from "./Modal"
import AddList from "./AddList"


export default function DemoLayout({ children }: { children: ReactNode }) {
  const dispatch = useDispatch()
  const { sidebar } = useSelector((state: RootState) => state.sidebar)
  const { mobilebar } = useSelector((state: RootState) => state.mobilebar)
  applyTheme()
  
  // const closeSidebar = () => { dispatch(sidebarAction.toggleSidebar()) }
  const closemobilebar = () => { dispatch(mobilebarAction.toggleMobilebar()) }

  return (
    <>
    
      <div className="flex flex-row ">
        <div>
          <div className={`${sidebar ? 'w-64': 'w-20'} hidden lg:block`}>
          <SideBar />
          </div>
          <div className=" lg:hidden">
            {mobilebar && <MobileBar isOpen={mobilebar} onClose={closemobilebar}/>}
          </div>
        </div>
        <div className={"flex flex-col w-full bg-[#f9fafb]"}>
            <Header />
          <div className={`m-4 p-2 ${mobilebar  ? 'max-lg:blur-sm': ""} `}>
            <div className="mt-20" >
            {children}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}