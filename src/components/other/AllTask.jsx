import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

    // AuthProvider.jsx se employees ka shared data aa raha hai
    const [userData, setUserData] = useContext(AuthContext)

    return (
        <div className='bg-[#1c1c1c] p-5 rounded-xl mt-5 border border-gray-700'>

            <h2 className='text-2xl font-semibold text-white mb-4'>
                Employee Task Overview
            </h2>

            {/* Header Row */}
            <div className='bg-gradient-to-r from-emerald-600 to-emerald-700 mb-3 py-3 px-4 flex justify-between rounded-lg text-white'>

                <h2 className='text-lg font-semibold w-1/5'>
                    Employee Name
                </h2>

                <h3 className='text-lg font-semibold w-1/5'>
                    New Task
                </h3>

                <h5 className='text-lg font-semibold w-1/5'>
                    Active Task
                </h5>

                <h5 className='text-lg font-semibold w-1/5'>
                    Completed
                </h5>

                <h5 className='text-lg font-semibold w-1/5'>
                    Failed
                </h5>

            </div>

            <div>

                {
                    // Har employee ka task summary render kar rahe hain
                    userData.map(function (elem, idx) {

                        return (
                            <div
                                key={idx}
                                className='border border-gray-700 bg-[#252525] hover:bg-[#2d2d2d] transition-all duration-200 mb-3 py-3 px-4 flex justify-between rounded-lg'
                            >

                                <h2 className='text-lg font-medium text-white w-1/5'>
                                    {elem.firstName}
                                </h2>

                                {/* taskCounts employee data object se aa rahe hain */}
                                <h3 className='text-lg font-bold text-blue-400 w-1/5'>
                                    {elem.taskCounts.newTask}
                                </h3>

                                <h5 className='text-lg font-bold text-yellow-400 w-1/5'>
                                    {elem.taskCounts.active}
                                </h5>

                                <h5 className='text-lg font-bold text-emerald-400 w-1/5'>
                                    {elem.taskCounts.completed}
                                </h5>

                                <h5 className='text-lg font-bold text-red-500 w-1/5'>
                                    {elem.taskCounts.failed}
                                </h5>

                            </div>
                        )
                    })
                }

            </div>

        </div>
    )
}

export default AllTask