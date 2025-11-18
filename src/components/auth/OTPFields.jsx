import {useTimer} from '@gabrielyotoo/react-use-timer'
import React, {useCallback, useEffect, useState} from 'react'
import Field from '../field/Field'

export default function OTPFields({getPhoneNumberValue, register}) {
    const [isResendDisabled, setIsResendDisabled] = useState(true)
    const {currentTime, start} = useTimer(10)

    const handleReSendOTP = useCallback(() => {
        setIsResendDisabled(true)
        start()
    }, [currentTime])

    useEffect(() => {
        start()
    }, [])

    useEffect(() => {
        if (currentTime <= 0) {
            setIsResendDisabled(false)
            start()
        }
    }, [currentTime])

    return (
        <>
            <Field label={'Email / Phone'}>
                <input
                    className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none disabled:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40'
                    type='text'
                    disabled
                    value={getPhoneNumberValue}
                    name='phone'
                />
            </Field>

            <Field label={'OTP Sent To Mobile'}>
                <input
                    className='text-base font-medium placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                    type='number'
                    name='otp'
                    id='number'
                    placeholder='Enter the OTP'
                    {...register('otp')}

                />
            </Field>

            {/* <button
                className='mt-2.5 bg-red-500 font-bold py-2.5 text-white uppercase hover:bg-black transition-all duration-300 disabled:opacity-35 disabled:bg-gray-400 disabled:cursor-not-allowed'
                disabled={isResendDisabled}
                onClick={handleReSendOTP}
            >
                {isResendDisabled ? `Resend OTP (${currentTime}s)` : 'Resend OTP'}
            </button> */}
        </>
    )
}
