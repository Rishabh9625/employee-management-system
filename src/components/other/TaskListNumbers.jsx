import React from 'react'

const TaskListNumbers = ({ data }) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-4 gap-5 mt-10'>

      {/* New Task Card */}
      <div className='rounded-2xl p-6 bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg hover:scale-[1.02] transition-all duration-200'>
        <h2 className='text-4xl font-bold'>
          {data.taskCounts.newTask}
        </h2>
        <h3 className='text-lg mt-2 font-medium opacity-90'>
          New Tasks
        </h3>
      </div>

      {/* Completed Task Card */}
      <div className='rounded-2xl p-6 bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg hover:scale-[1.02] transition-all duration-200'>
        <h2 className='text-4xl font-bold'>
          {data.taskCounts.completed}
        </h2>
        <h3 className='text-lg mt-2 font-medium opacity-90'>
          Completed Tasks
        </h3>
      </div>

      {/* Active Task Card */}
      <div className='rounded-2xl p-6 bg-gradient-to-br from-yellow-400 to-yellow-600 text-black shadow-lg hover:scale-[1.02] transition-all duration-200'>
        <h2 className='text-4xl font-bold'>
          {data.taskCounts.active}
        </h2>
        <h3 className='text-lg mt-2 font-medium'>
          Active Tasks
        </h3>
      </div>

      {/* Failed Task Card */}
      <div className='rounded-2xl p-6 bg-gradient-to-br from-red-500 to-red-700 text-white shadow-lg hover:scale-[1.02] transition-all duration-200'>
        <h2 className='text-4xl font-bold'>
          {data.taskCounts.failed}
        </h2>
        <h3 className='text-lg mt-2 font-medium opacity-90'>
          Failed Tasks
        </h3>
      </div>

    </div>
  )
}

export default TaskListNumbers