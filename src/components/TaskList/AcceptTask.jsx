import React from 'react'

const AcceptTask = ({ data }) => {

    return (
        <div className='flex-shrink-0 w-[300px] p-5 bg-[#1f1f1f] border border-gray-700 rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-200'>

            {/* Top Row: Category + Date */}
            <div className='flex justify-between items-center'>

                {/* category coming from CreateTask.jsx */}
                <h3 className='bg-emerald-600 text-white text-xs px-3 py-1 rounded-full'>
                    {data.category}
                </h3>

                <h4 className='text-xs text-gray-400'>
                    {data.taskDate}
                </h4>

            </div>

            {/* Task Title */}
            <h2 className='mt-5 text-xl font-bold text-white'>
                {data.taskTitle}
            </h2>

            {/* Task Description */}
            <p className='text-sm mt-2 text-gray-400 leading-relaxed'>
                {data.taskDescription}
            </p>

            {/* Action Buttons */}
            <div className='flex justify-between mt-6 gap-2'>

                <button className='w-1/2 bg-green-600 hover:bg-green-700 transition-all text-white rounded-lg font-medium py-2 text-xs'>
                    Mark Completed
                </button>

                <button className='w-1/2 bg-red-600 hover:bg-red-700 transition-all text-white rounded-lg font-medium py-2 text-xs'>
                    Mark Failed
                </button>

            </div>

        </div>
    )
}

export default AcceptTask