import React, { useState } from 'react'

const Login = ({ handleLogin }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)

    const submitHandler = (e) => {
        e.preventDefault()

        // Login function ko email aur password bhej rahe hain
        handleLogin(email, password)

        setEmail("")
        setPassword("")
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center bg-[#0f172a]'>

            <div className='w-[400px] border border-emerald-600 rounded-2xl p-10 bg-[#111827] shadow-xl'>

                <h1 className='text-3xl text-white font-bold text-center'>
                    Welcome Back 👋
                </h1>

                <p className='text-gray-400 text-center mt-2'>
                    Login to continue
                </p>

                <form
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}
                    className='flex flex-col mt-8'
                >

                    <input
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required
                        className='outline-none bg-transparent border border-gray-600 text-white font-medium text-lg py-3 px-5 rounded-xl placeholder:text-gray-500 focus:border-emerald-500'
                        type="email"
                        placeholder='Enter your email'
                    />

                    <div className='relative mt-4'>

                        <input
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                            }}
                            required
                            className='w-full outline-none bg-transparent border border-gray-600 text-white font-medium text-lg py-3 px-5 rounded-xl placeholder:text-gray-500 focus:border-emerald-500'
                            type={showPassword ? "text" : "password"}
                            placeholder='Enter password'
                        />

                        {/* Password show/hide karne ke liye */}
                        <button
                            type='button'
                            onClick={() => {
                                setShowPassword(!showPassword)
                            }}
                            className='absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500'
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>

                    </div>

                    <div className='flex items-center justify-between mt-4'>

                        <label className='flex items-center gap-2 text-gray-300 text-sm'>

                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={() => {
                                    setRememberMe(!rememberMe)
                                }}
                            />

                            Remember Me

                        </label>

                        <button
                            type='button'
                            className='text-sm text-emerald-500 hover:text-emerald-400'
                        >
                            Forgot Password?
                        </button>

                    </div>

                    <button className='mt-6 text-white hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-3 rounded-xl transition-all duration-200'>
                        Log In
                    </button>

                </form>

            </div>

        </div>
    )
}

export default Login