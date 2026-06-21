import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    // AuthProvider.jsx se employees ka shared data aa raha hai
    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()

        // Naya task object create kar rahe hain
        const task = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            active: false,
            newTask: true,
            failed: false,
            completed: false
        }

        const data = userData

        // Selected employee ko task assign kar rahe hain
        data.forEach(function (elem) {

            if (asignTo === elem.firstName) {

                elem.tasks.push(task)

                // Dashboard stats update karne ke liye
                elem.taskCounts.newTask =
                    elem.taskCounts.newTask + 1
            }

        })

        setUserData(data)

        console.log(data)

        // Submit ke baad form reset
        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate('')
        setTaskDescription('')
    }

    return (
        <div className='p-6 bg-[#1c1c1c] mt-5 rounded-xl border border-gray-700'>

            <h2 className='text-2xl font-semibold text-white mb-6'>
                Create New Task
            </h2>

            <form
                onSubmit={(e) => {
                    submitHandler(e)
                }}
                className='flex flex-wrap w-full items-start justify-between'
            >

                <div className='w-1/2'>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-1'>
                            Task Title
                        </h3>

                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-lg outline-none bg-transparent border border-gray-500 mb-4 focus:border-emerald-500'
                            type="text"
                            placeholder='Make a UI design'
                        />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-1'>
                            Due Date
                        </h3>

                        <input
                            value={taskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-lg outline-none bg-transparent border border-gray-500 mb-4 focus:border-emerald-500'
                            type="date"
                        />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-1'>
                            Assign To
                        </h3>

                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setAsignTo(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-lg outline-none bg-transparent border border-gray-500 mb-4 focus:border-emerald-500'
                            type="text"
                            placeholder='Employee Name'
                        />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-1'>
                            Category
                        </h3>

                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-lg outline-none bg-transparent border border-gray-500 mb-4 focus:border-emerald-500'
                            type="text"
                            placeholder='Design, Development etc.'
                        />
                    </div>

                </div>

                <div className='w-2/5 flex flex-col items-start'>

                    <h3 className='text-sm text-gray-300 mb-1'>
                        Description
                    </h3>

                    <textarea
                        value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }}
                        className='w-full h-44 text-sm py-3 px-4 rounded-lg outline-none bg-transparent border border-gray-500 focus:border-emerald-500 resize-none'
                    >
                    </textarea>

                    <button className='bg-emerald-500 hover:bg-emerald-600 transition-all duration-200 py-3 px-5 rounded-lg text-sm font-semibold mt-4 w-full'>
                        Create Task
                    </button>

                </div>

            </form>

        </div>
    )
}

export default CreateTask