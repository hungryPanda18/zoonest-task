import { ChatBubbleLeftRightIcon, UserGroupIcon } from "@heroicons/react/24/outline"

interface DashboardProps{
    heading: string,
    count: number, 
    // icon: string
}

export default function DashboardItem({heading, count}: DashboardProps) {
    // const  = icon
    return(
        <div className="flex flex-col border-1 border-gray-200 p-3 justify-between rounded-2xl col-span-2 m-2">
            <div className="bg-[#f2f4f7] w-fit p-3 rounded-lg  border-gray-200">
                <ChatBubbleLeftRightIcon  className="size-8"/>
            </div>
            <div className="mt-4">
                <h1 className="text-md">{heading}</h1>
                <div className="flex justify-between items-baseline mt-4">
                <span className="text-5xl font-bold">{count}</span>
                {/* <span className="rounded-xl bg-[#abecca]  px-2">/24</span> */}
                </div>
            </div>
        </div>
    )
}