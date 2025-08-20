'use client'

import { ReactNode } from "react";
import { RootState } from "@/lib/redux/store"
import { useSelector } from "react-redux";
// import { useSelector  } from "react-redux";

export default function PageLayout({children} : {children: ReactNode} ) {
    const {mobilebar} = useSelector((state: RootState) => state.mobilebar)
    return( 
        <div className={`m-4 p-2  ${mobilebar ? "max-lg:blur-sm ": " "} `}>
            <div className="mt-20">
        {children}
            </div>
        </div>
    )
}