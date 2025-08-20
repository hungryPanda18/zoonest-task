'use client'

import { useEffect } from "react"
import { RootState } from "../lib/redux/store"
import { useSelector } from "react-redux"  




function changePageTheme(newTheme: string) {
      const elements = document.querySelectorAll('.custom-theme')
      // console.log("these are the elements", elements)
      if(!elements) return;
  
      elements.forEach(item => {
        item.classList.remove('text-[#456fff]', 'text-[#32a852]', 'text-[#27F5B0]') 
        // console.log("After removing class", elements)
        item.classList.add(`text-[${newTheme}]`)
        // console.log("After adding new theme", elements)
      })

      const buttons = document.querySelectorAll('button.custom-theme')
      // console.log("these are the elements", elements)
      if(!elements) return;
  
      buttons.forEach(item => {
        item.classList.remove('bg-[#456fff]', 'bg-[#32a852]', 'bg-[#27F5B0]') 
        // console.log("After removing class", elements)
        item.classList.add(`bg-[${newTheme}]`)
        // console.log("After adding new theme", elements)
      })
        console.log("Hook working")
    }

export const applyTheme =  function useApplyTheme() {

  const theme = useSelector((state: RootState) => state.theme.theme)
  const  initialRender  = useSelector((state: RootState) => state.theme.initialRender)
  useEffect(() => {

    if(!initialRender) {
      changePageTheme(theme)
    }
    
  }, [theme])
}
  
