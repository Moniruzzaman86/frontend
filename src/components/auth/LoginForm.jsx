import React from 'react'
import {useForm} from 'react-hook-form'
import Field from '../field/Field'

export default function LoginForm({setLoginType, setEmail}) {
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm()

    const submitForm = (formData) => {
        if (formData.user) {
            setLoginType('password')
            setEmail(formData.user)
        }
    }

    return (
        <form onSubmit={handleSubmit(submitForm)}>
            <Field label={'Email / Phone'} error={errors.user}>
                <input
                    className='px-4 py-2 w-full border border-gray-400 outline-none mt-2.5'
                    {...register('user', {required: 'Email/Phone must be provided.'})}
                    type='text'
                    id='user'
                    placeholder='Enter Email/Phone'
                />
            </Field>

            <div className='flex flex-row flex-wrap justify-between items-center w-full mt-5 mb-8'>
                <Field>
                    <button
                        className='bg-red-500 font-bold text-white px-10 py-2.5 transition-all duration-300 hover:bg-black'
                        type='submit'
                    >
                        Enter Password
                    </button>
                </Field>
            </div>
        </form>
    )
}
