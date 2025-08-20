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


export default function DemoLayout({ children }: { children: ReactNode }) {
  const dispatch = useDispatch()
  // const [ pageTheme, setPageTheme ]= useState("#456fff")
  const { sidebar } = useSelector((state: RootState) => state.sidebar)
  const { mobilebar } = useSelector((state: RootState) => state.mobilebar)
  // const theme = useSelector((state: RootState) => state.theme.theme)
  // const  initialRender  = useSelector((state: RootState) => state.theme.initialRender)
  
  
  
  // console.log("The theme is",theme)
  applyTheme()

  useEffect(() => {
    // document.body.classList.remove('light', 'dark');
    
    // document.body.classList.add(theme);

    // console.log("Checkingg")
    // function changePageTheme(newTheme: string) {
    //   const elements = document.querySelectorAll('.custom-theme')
    //   // console.log("these are the elements", elements)
    //   if(!elements) return;
  
    //   elements.forEach(item => {
    //     item.classList.remove('text-[#456fff]', 'text-[#32a852]') 
    //     // console.log("After removing class", elements)
    //     item.classList.add(`text-[${newTheme}]`)
    //     // console.log("After adding new theme", elements)
    //   })

    //   const buttons = document.querySelectorAll('button.custom-theme')
    //   // console.log("these are the elements", elements)
    //   if(!elements) return;
  
    //   buttons.forEach(item => {
    //     item.classList.remove('bg-[#456fff]', 'bg-[#32a852]') 
    //     // console.log("After removing class", elements)
    //     item.classList.add(`bg-[${newTheme}]`)
    //     // console.log("After adding new theme", elements)
    //   })

      // elements.forEach(item => {
      //   item.classList.remove('bg-[#456fff]', 'bg-[#32a852]') 
      //   // console.log("After removing class", elements)
      //   item.classList.add(`bg-[${newTheme}]`)
      //   // console.log("After adding new theme", elements)
      // })

      // console.log('Element after removing class', elements)
  
      // elements.classList.add(`text-[${newTheme}]`)
    // }
    // if(!initialRender) {

    //   changePageTheme(theme)
    // }

  }, [])
  
  
  const closeSidebar = () => { dispatch(sidebarAction.toggleSidebar()) }
  const closemobilebar = () => { dispatch(mobilebarAction.toggleMobilebar()) }



  return (
    // <Provider store={store}>
      <div className="flex flex-row ">
        <div className="">

          <div className={`${sidebar ? 'w-72': 'w-24'} hidden lg:block`}>
          {sidebar && <SideBar isOpen={sidebar} onClose={closeSidebar}/>}
          {!sidebar && <MiniSideBar />}

          </div>
          <div className={`${mobilebar ? '': ''} lg:hidden`}>
            {mobilebar && <MobileBar isOpen={mobilebar} onClose={closemobilebar}/>}
          </div>
        </div>

        <div className={"flex flex-col w-full bg-[#f9fafb]"}>
          <div className="">
            <Header />
          </div>
          <div className="">
            {children}
          </div>
        </div>
      </div>
    // </Provider> bg-[#f9fafb]  [#f2f4f7]
  )
}