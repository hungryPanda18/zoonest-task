'use client'
import EmployeeTable from "@/components/EmployeeTable";
import PageLayout from "@/components/PageLayout"
import { applyTheme } from '../../hooks/useApplyTheme'

export default function Page() {
    applyTheme()
    
    return(
        <>
        <PageLayout>

            <h1 className="text-2xl lg:text-4xl my-5 ">Employee List</h1>
            <div className=" max-w-full overflow-x-auto rounded-2xl bg-white border-1 border-gray-200 ">
              <div className=" min-w-[730px]  p-4">
                <EmployeeTable />
                </div>
                {/* {employees.map()} */}
            </div>
        </PageLayout>
        </>
    )
}