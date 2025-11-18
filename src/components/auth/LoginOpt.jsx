import React, { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import Field from '../field/Field'

export default function LoginOtp({ setLoginType }) {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [timeLeft, setTimeLeft] = useState(60);
    const inputRefs = useRef([]);

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setInterval(() => {
                setTimeLeft(timeLeft - 1)
            }, 1000)
            return () => clearInterval(timer)
        }
    }, [timeLeft]);

    const handleChange = (e, index) => {
        const value = e.target.value
        if (/^\d?$/.test(value)) {
            const newOtp = [...otp]
            newOtp[index] = value
            setOtp(newOtp)
            if (value && index < 5) {
                inputRefs.current[index + 1].focus()
            }
        }
    }

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus()
        }
    }

    const submitForm = (formData) => {
        console.log(otp.join(""))
    }

    const resendOtp = () => {
        setTimeLeft(60)
    }

    return (
        <form onSubmit={handleSubmit(submitForm)} className="space-y-4 mb-5">
            <div>
                <div className='mb-5'>
                    <label className="block text-sm font-medium text-center text-gray-700">
                        Please enter the OTP sent to
                    </label>
                    <button className='flex justify-center items-center text-red-500 text-center w-full' type='button' onClick={() => setLoginType("initial")}>Change</button>
                </div>
                <div className="flex justify-between items-center space-x-2 mt-1">
                    {otp.map((value, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength="1"
                            value={value}
                            onChange={(e) => handleChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            ref={el => inputRefs.current[index] = el}
                            className="w-16 h-16 border border-gray-300 rounded-md text-center text-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    ))}
                </div>
                {errors.otp && <span className="text-red-600 text-sm">{errors.otp.message}</span>}
            </div>

            <div className="flex justify-between items-center">
                <span className="text-sm text-red-600">
                    {`0:${timeLeft.toString().padStart(2, '0')}`}
                </span>
                <button
                    type="button"
                    onClick={resendOtp}
                    className="text-sm text-indigo-600 hover:underline"
                >
                    Resend OTP
                </button>
            </div>

            <Field>
                <button
                    type="submit"
                    className='bg-red-500 font-bold px-12 py-2.5 text-white border transition-all duration-300 hover:bg-black'
                >
                    Verify
                </button>
            </Field>
        </form>
    )
}
