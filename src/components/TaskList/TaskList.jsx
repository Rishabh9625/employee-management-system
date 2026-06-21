import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {

    return (
        <div className='mt-16'>

            {/* Section Header */}
            <div className='flex items-center justify-between mb-4'>

                <h2 className='text-xl font-semibold text-white'>
                    Your Tasks
                </h2>

                <span className='text-xs text-gray-400'>
                    Scroll horizontally →
                </span>

            </div>

            {/* Scroll container */}
            <div
                id='tasklist'
                className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-4 px-2 rounded-xl bg-[#1c1c1c] border border-gray-700 shadow-inner'
            >

                {/* safety check */}
                {
                    data && data.tasks && data.tasks.length > 0 ? (

                        data.tasks.map((elem, idx) => {

                            // active task
                            if (elem.active) {
                                return <AcceptTask key={idx} data={elem} />
                            }

                            // new task
                            if (elem.newTask) {
                                return <NewTask key={idx} data={elem} />
                            }

                            // completed task
                            if (elem.completed) {
                                return <CompleteTask key={idx} data={elem} />
                            }

                            // failed task
                            if (elem.failed) {
                                return <FailedTask key={idx} data={elem} />
                            }

                            return null

                        })

                    ) : (

                        /* Empty state UI */
                        <div className='w-full flex flex-col items-center justify-center text-gray-400 py-10'>

                            <div className='text-4xl mb-2'>📭</div>

                            <p className='text-sm'>
                                No tasks available right now
                            </p>

                            <span className='text-xs text-gray-500 mt-1'>
                                Create a new task to get started
                            </span>

                        </div>

                    )
                }

            </div>

        </div>
    )
}

export default TaskList