import { CalendarIcon, UserCircleIcon } from "@heroicons/react/24/outline"

interface Taskitem {
    task: string,
    date: string, 
}

export default function TaskItem({task, date}: Taskitem) {
    return(
        <>
            <div className="flex lg:flex-row flex-col border-1 border-gray-200 rounded-2xl justify-between m-2  p-3">
                <div className="flex mx-2  items-baseline md:w-4/6 lg:w-full w-full my-2">
                <input type="checkbox" />
                <p className="mx-2">{task}</p>

                </div>
                <div className="flex gap-4 lg:w-3/6 flex-col">
                    <div className="lg:ml-auto flex lg:flex-row flex-row lg:gap-4 gap-2 mx-2">

                    <CalendarIcon className="size-6" />
                    <p className="inline-flex">{date}</p>
                    <UserCircleIcon className="size-6" />
                    </div>
                </div>

            </div>
        </>
    )
}