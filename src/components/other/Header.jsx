import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {

  // const [username, setUsername] = useState('')

  // if(!data){
  //   setUsername('Admin')
  // }else{
  //   setUsername(data.firstName)
  // }

  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // window.location.reload()
  }

  
  return (
   <div className='flex items-center justify-between bg-[#1c1c1c] p-4 rounded-xl border border-gray-700'>

    {/* Left side greeting */}
    <div>

        <h1 className='text-xl text-gray-300 font-medium'>
            Hello 👋
        </h1>

        <h2 className='text-3xl font-bold text-emerald-400'>
            username
        </h2>

    </div>

    {/* Right side button */}
    <button
        onClick={logOutUser}
        className='bg-red-600 hover:bg-red-700 active:scale-95 transition-all duration-200 text-white font-semibold px-6 py-2 rounded-lg shadow-md'
    >
        Log Out
    </button>

</div>
  )
}

export default Header