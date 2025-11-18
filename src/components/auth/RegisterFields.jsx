import React from 'react'
import Field from '../field/Field'

const RegisterFields = ({register}) => {
    return (
        <>
            <Field label={'Enter Full Name'}>
                <input
                    className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                    {...register('name')}
                    type='name'
                    placeholder='Enter the Full Name'
                />
            </Field>

            <Field label={'Enter Phone Number'}>
                <input
                    className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                    {...register('phone')}
                    type='text'
                    placeholder='Enter the Phone Number'
                />
            </Field>

            <Field label={'Enter your password'}>
                <input
                    className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                    {...register('password')}
                    type='password'
                    placeholder='Set Password'
                />
            </Field>
            <Field label={'Confirm your password'}>
                <input
                    className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                    {...register('confirmpassword')}
                    type='password'
                    placeholder='Confirm Password'
                />
            </Field>
        </>
    )
}

export default RegisterFields
