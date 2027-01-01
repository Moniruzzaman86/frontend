import { yupResolver } from '@hookform/resolvers/yup'
import clsx from 'clsx'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaFacebook, FaGooglePlusG } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import * as yup from 'yup'
import axo from '../../assets/axios/Axios'
import OTPFields from '../../components/auth/OTPFields'
import PhoneNumberField from '../../components/auth/PhoneNumberField'
import RegisterFields from '../../components/auth/RegisterFields'
const bgimg = '/images/gadgethut-watermark.webp'
import { toast } from 'react-toastify'

// Validation Schemas
const registerFormSchema = yup.object().shape({
    phone: yup.string().min(11).required('Phone number is required'),
    password: yup.string().min(8).required('Password is required'),
    confirmpassword: yup
        .string()
        .oneOf([yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required'),
    name: yup.string().required('Full Name is required'),
})

const otpFormSchema = yup.object().shape({
    otp: yup.string().min(6).required('OTP is required'),
})

export default function RegisterPage() {
    const [step, setStep] = useState(1)

        const navigate = useNavigate()
    

    // Registration form
    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
        watch,
    } = useForm({
        resolver: yupResolver(registerFormSchema),
        mode: 'onChange',
    })

    const getPhoneNumberValue = watch('phone')

    const submitForm = async (formData) => {
        console.log('formData', formData)

        const { name, password, phone } = formData

        try {
            const response = await axo.post('/user/register', {
                name,
                password,
                password_confirmation: password,
                phone,
            })

            if (response.status === 200 && response.data.success) {
                setStep(2)
                toast.success('OTP sent successfully')
            }

            console.log('response', response)
        } catch (error) {
            console.error(error)
            // toast.error('Registration failed. Please try again.')
            if (error.response && error.response.data && error.response.data.message) {
                const messages = error.response.data.message
                // Loop through error messages and show each one
                Object.keys(messages).forEach((field) => {
                    messages[field].forEach((msg) => {
                        toast.error(msg)
                    })
                })
            } else {
                toast.error('An unexpected error occurred. Please try again.')
            }
        }
    }

    // OTP form
    const {
        register: otpRegister,
        handleSubmit: handleOTPSubmit,
        formState: { errors: otpErrors, isValid: otpisValid },
    } = useForm({
        resolver: yupResolver(otpFormSchema),
        mode: 'onChange',
    })

    console.log("otpErrors", otpErrors)

    const submitOTP = async (formData) => {
        console.log('OTP formData', formData)

        const { otp } = formData
        const cleanPhone = getPhoneNumberValue.replace(/\D/g, '') // optional phone cleanup

        try {
            const response = await axo.post('/user/verify', {
                otp,
                login: cleanPhone,
            })

            if (response.status === 200 && response.data.success) {
                toast.success('OTP verified successfully! Please sign in.')
                navigate('/user/login')
            }

            console.log('response', response)
        } catch (error) {
            console.error(error)
            toast.error('OTP verification failed. Please try again.')
        }
    }

    return (
        <section className='relative top-0 left-0 right-0 w-full py-5'>
            <div className='max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full'>
                <div className='flex flex-col flex-wrap w-full py-10 bg-[#F7F7F7]'>
                    <div className='flex flex-col flex-wrap mx-auto w-full px-3 md:w-[85%] md:px-0 lg:w-[60%]'>
                        <div className='grid md:grid-cols-[40%_60%] w-full'>
                            <div
                                className='hidden md:flex flex-col flex-wrap justify-end w-full bg-no-repeat bg-[#FFE0E0]'
                                style={{ backgroundImage: `url(${bgimg})` }}
                            >
                                <div className='flex flex-col flex-wrap px-5 py-5 w-full text-red-500'>
                                    <h2 className='text-2xl font-semibold'>LOOKS LIKE YOU'RE NEW HERE!</h2>
                                    <p className='text-base font-normal mt-2.5'>
                                        Sign up with your mobile number to get started
                                    </p>
                                </div>
                            </div>

                            <div className='flex flex-col flex-wrap py-5 px-8 w-full bg-white'>
                                {step === 1 && (
                                    <form onSubmit={handleSubmit(submitForm)}>
                                        <div className='pb-5'>
                                            <RegisterFields register={register} errors={errors} />
                                        </div>

                                        <button
                                            className={clsx(
                                                'mb-5 bg-red-500 font-bold py-2.5 text-white hover:bg-black transition-all duration-300 px-5',
                                            )}
                                            type='submit'
                                        >
                                            Sign Up
                                        </button>
                                    </form>
                                )}

                                {step === 2 && (
                                    <form onSubmit={handleOTPSubmit(submitOTP)}>
                                        <div className='flex flex-col flex-wrap w-full pb-5'>
                                            <OTPFields register={otpRegister} errors={otpErrors} getPhoneNumberValue={getPhoneNumberValue} />
                                            {import.meta.env.VITE_DEMO === 'true' && (
                                                <p className='mt-3 text-sm'>Portfolio demo: no SMS is sent. Use the code <b>123456</b>.</p>
                                            )}
                                        </div>

                                        <button
                                            className={clsx(
                                                'mb-5 bg-red-500 font-bold py-2.5 text-white hover:bg-black transition-all duration-300 px-5',
                                            )}
                                            type='submit'
                                        >
                                            Verify OTP
                                        </button>
                                    </form>
                                )}

                                <div>
                                    <div className='flex flex-col flex-wrap justify-center items-center w-full pb-5 border-b border-red-500'>
                                        <span className='text-base font-normal'>
                                            Existing User?{' '}
                                            <Link
                                                className='text-red-500 text-base font-medium hover:underline'
                                                to={'/user/login'}
                                            >
                                                Sign In!
                                            </Link>
                                        </span>
                                        <p className='text-center mt-5 text-base font-normal'>
                                            By continuing, you agree to the{' '}
                                            <Link className='text-red-500 hover:underline' to={'/'}>
                                                Terms of Usage
                                            </Link>{' '}
                                            and{' '}
                                            <Link className='text-red-500 hover:underline' to={'/'}>
                                                Privacy Policy
                                            </Link>{' '}
                                            of GadgetHut
                                        </p>
                                    </div>

                                    <div className='flex flex-row flex-wrap justify-between items-center py-5 w-full'>
                                        <span className='text-black/60 font-medium text-base'>Login With</span>
                                        <div className='flex flex-row flex-wrap gap-x-5'>
                                            <button type='button'>
                                                <FaGooglePlusG className='text-4xl' />
                                            </button>
                                            <button type='button'>
                                                <FaFacebook className='text-2xl' />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
