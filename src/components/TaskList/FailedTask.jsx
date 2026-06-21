import React from 'react'

const FailedTask = ({ data }) => {

  return (
    <div className='flex-shrink-0 w-[300px] p-5 bg-[#1c1c1c] border border-gray-700 rounded-2xl shadow-md hover:border-red-500 transition-all duration-200'>

      {/* Top Row */}
      <div className='flex justify-between items-center'>

        {/* Category from CreateTask.jsx */}
        <h3 className='text-xs px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20'>
          {data.category}
        </h3>

        <h4 className='text-xs text-gray-400'>
          {data.taskDate}
        </h4>

      </div>

      {/* Title */}
      <h2 className='mt-5 text-xl font-semibold text-white'>
        {data.taskTitle}
      </h2>

      {/* Description */}
      <p className='text-sm mt-2 text-gray-400 leading-relaxed'>
        {data.taskDescription}
      </p>

      {/* Status Button */}
      <div className='mt-6'>

        <button className='w-full bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 transition-all rounded-lg font-medium py-2 text-xs'>

          Task Failed ✕

        </button>

      </div>

    </div>
  )
}

export default FailedTask