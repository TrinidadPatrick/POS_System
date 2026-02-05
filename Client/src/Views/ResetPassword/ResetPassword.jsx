import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import http from '../../http'
import logo from '../../MainUtilities/Logo/Logo.png'
import loginImage from '../LoginView/Images/Login.svg'
import LoadingProcess from '../../MainUtilities/Loader/LoadingProcess'
import { FaEyeSlash, FaRegEye } from "react-icons/fa";

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [text, settext] = useState('')
    const [fields, setFields] = useState({
        token: searchParams.get('token') || '',
        email: searchParams.get('email') || '',
        password: '',
        password_confirmation: '',
    })

    const handleChange = (key, value) => {
        setFields({ ...fields, [key]: value })
    }

    const submit = async (e) => {
        e.preventDefault()
        if (fields.password !== fields.password_confirmation) {
            settext("Passwords do not match")
            return
        }

        try {
            setLoading(true)
            const result = await http.post('reset-password', fields)
            if (result.status === 200) {
                settext("Password reset successful! Redirecting...")
                setTimeout(() => {
                    navigate('/login')
                }, 2000)
            }
        } catch (error) {
            settext(error.response?.data?.message || "An error occurred during password reset")
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className='w-full h-full bg-theme-extraLight flex flex-col justify-center items-center'>
            {/* Main Container */}
            <div className='w-full h-full semiSm:w-[90%] xl:w-[70%] semiSm:h-[90%] bg-gray-100 shadow-lg semiSm:rounded-2xl grid grid-cols-1 sm:grid-cols-2 overflow-hidden'>
                <div className='hidden sm:flex flex-col items-center justify-center bg-white p-10 relative'>
                    <img src={loginImage} alt="image" className='-top-[20] w-64 miniMd:w-72 lg:w-96 ' />
                </div>
                {/* Right Container */}
                <div className='bg-white w-full px-5 lg:px-24 flex flex-col space-y-5 justify-center items-center'>
                    <div id='Logo_container' className='w-full flex justify-center py-0'>
                        <img src={logo} alt="Logo" className='w-48' />
                    </div>
                    <div className='w-full flex flex-col space-y-2 items-center'>
                        <h2 className='text-2xl font-bold text-gray-700'>Reset Password</h2>
                        <p className='text-gray-400 text-center text-sm'>Enter your new password below to regain access to your account.</p>
                    </div>
                    <p className={`text-sm ${text.includes('successful') ? 'text-green-500' : 'text-red-500'}`}>{text}</p>
                    <form onSubmit={submit} className='w-full flex flex-col space-y-4'>
                        {/* New Password */}
                        <div className='w-full relative flex flex-col items-start'>
                            <label className='text-gray-400 my-1'>New Password</label>
                            <input 
                                required 
                                value={fields.password} 
                                onChange={(e) => handleChange('password', e.target.value)} 
                                type={showPassword ? 'text' : 'password'} 
                                className='p-2 w-full border-2 border-gray-100 rounded-md' 
                                placeholder='At least 8 characters'
                            />
                            {
                                showPassword ?
                                    <button type='button' onClick={(e) => { e.preventDefault(); setShowPassword(false) }} className='absolute top-10 right-3'><FaRegEye size={17} /></button>
                                    :
                                    <button type='button' onClick={(e) => { e.preventDefault(); setShowPassword(true) }} className='absolute top-10 right-3'><FaEyeSlash size={17} /></button>
                            }
                        </div>
                        {/* Confirm Password */}
                        <div className='w-full flex flex-col items-start'>
                            <label className='text-gray-400 my-1'>Confirm Password</label>
                            <input 
                                required 
                                value={fields.password_confirmation} 
                                onChange={(e) => handleChange('password_confirmation', e.target.value)} 
                                type={showPassword ? 'text' : 'password'} 
                                className='p-2 w-full border-2 border-gray-100 rounded-md' 
                                placeholder='Repeat your password'
                            />
                        </div>
                        {/* Submit Button */}
                        <div className='w-full py-1'>
                            <button 
                                type='submit' 
                                disabled={loading}
                                className='w-full flex justify-center items-center h-10 hover:bg-theme-light bg-theme-medium text-white rounded-md disabled:opacity-50'
                            >
                                {loading ? <LoadingProcess /> : "Update Password"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    )
}

export default ResetPassword