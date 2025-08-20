'use client'

import PageLayout from "@/components/PageLayout";
import TaskItem from "@/components/TaskItem";
import { applyTheme } from '../../hooks/useApplyTheme'



export default function Page() {
    applyTheme()
    const taskList = [
        {
            task: 'Why did i moved here? I guess it was the weather!',
            date: '08-11-2025'
        },
        {
            task: 'Lucia, do you know why you\'re here?',
            date: '04-02-2025'
        },
        {
            task: 'Bad Luck, i guess!',
            date: '30-02-2025'
        }
    ]
    return(
        <>
            <PageLayout>
                <h1 className=" text-2xl lg:text-4xl ">Task Lists</h1>
                <div className="bg-white  border-1 border-gray-200 rounded-2xl p-3 mt-3">
                    <div className="flex flex-row-reverse border-b-1 border-gray-200 ">
                        <button className="bg-[#456fff] text-white p-3 rounded-xl m-2  custom-theme">+ Add Task</button>
                    </div>
                    <div className="p-2">
                        <h1 className="text-xl font-semibold ">To Do</h1>
                        {taskList.map((item) => <TaskItem key={item.date} task={item.task} date={item.date}/>)}
                        {/* <TaskItem /> */}
                    </div>
                    <div className="p-2">
                        <h1 className="text-xl font-semibold ">In Progress</h1>
                        {taskList.map((item) => <TaskItem key={item.date} task={item.task} date={item.date}/>)}
                        {/* <TaskItem /> */}
                    </div>
                    <div className="p-2">
                        <h1 className="text-xl font-semibold ">Completed</h1>
                        {taskList.map((item) => <TaskItem key={item.date} task={item.task} date={item.date}/>)}
                        {/* <TaskItem /> */}
                    </div>
                </div>
            </PageLayout>
        </>
    )
}