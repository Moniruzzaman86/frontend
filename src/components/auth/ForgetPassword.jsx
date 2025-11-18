import React from 'react'
import { useForm } from 'react-hook-form'
import Field from '../field/Field'

export default function ForgetPassword({ email, setLoginType }) {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const submitForm = (formData) => {
        console.log(otp.join(""))
    }

    return (
        <form className="mb-5 space-y-4" onSubmit={handleSubmit(submitForm)}>
            <div>

                <Field label={'Email / Phone'} error={errors.email}>
                    <input
                        className='px-4 py-2 w-full border border-gray-400 outline-none mt-2.5'
                        {...register('user', { required: 'Email/Phone must be provided' })}
                        id={'user'}
                        placeholder='Enter Email/Phone'
                    />
                </Field>

                <Field label={'Password'} error={errors.password}>
                    <div className='relative'>
                        <input
                            className='px-4 py-2 w-full border border-gray-400 outline-none mt-2.5'
                            {...register('password', { required: 'Password must be provided' })}
                            id={'password'}
                            type='password'
                            placeholder='Enter New Password'
                        />
                    </div>
                </Field>
            </div>

            <Field>
                <button
                    type="submit"
                    onClick={() => setLoginType("initial")}
                    className='bg-red-500 font-bold px-12 py-2.5 text-white border transition-all duration-300 hover:bg-black'
                >
                    Confirmed
                </button>
            </Field>
        </form>
    );
}
