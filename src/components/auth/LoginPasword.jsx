import React, {useState} from 'react'
import {useForm} from 'react-hook-form'
import {useNavigate} from 'react-router-dom'

import axo from '../../assets/axios/Axios'
import {useAuthContext} from '../../context/AuthContext'
import Field from '../field/Field'

const handleLogin = async ({user, password}) => {
    return await axo.post('/user/login', {
        login: user,
        password: password,
    })
}

export default function LoginPasword({email, setLoginType}) {
    const {login, user: authUser} = useAuthContext()
    const [loading, setLoading] = useState()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: {errors},
        setValue,
        setError,
    } = useForm({
        defaultValues: {
            user: email,
            password: '',
        },
    })

    const submitForm = async (formData) => {
        const {user, password} = formData
        setLoading(true)
        try {
            const response = await handleLogin({user, password})
            login({token: response.data.token, ...response.data.data})
            navigate('/')
        } catch (error) {
            setError('root.credentials', {type: 'custom', message: error?.response?.data?.error})
            console.log(error)
        }
        setLoading(false)
    }

    //setValue('user')

    return (
        <form className='pb-5' onSubmit={handleSubmit(submitForm)}>
            <Field label={'Email / Phone'} error={errors.email}>
                <input
                    className='px-4 py-2 w-full border border-gray-400 outline-none mt-2.5'
                    {...register('user', {required: 'Email/Phone must be provided'})}
                    id={'user'}
                    placeholder='Enter Email/Phone'
                />
            </Field>

            <Field label={'Password'} error={errors.password}>
                <div className='relative'>
                    <input
                        className='px-4 py-2 w-full border border-gray-400 outline-none mt-2.5'
                        {...register('password', {required: 'Password must be provided'})}
                        id={'password'}
                        type='password'
                        placeholder='Enter Password'
                    />
                    <button
                        className='text-red-500 underline absolute top-[-20px] right-0'
                        type='button'
                        onClick={() => setLoginType('forgot-password')}
                    >
                        Forgot Password?
                    </button>
                </div>
            </Field>
            <div className='mt-4'>
                <button
                    type='submit'
                    className='text-white bg-danger text-xs lg:text-sm font-normal uppercase py-3 px-3 rounded w-full'
                >
                    {loading ? 'Logining...' : 'Login'}
                </button>
            </div>
            {errors?.root?.credentials && <p className='text-danger'>{errors.root.credentials.message}</p>}
        </form>
    )
}
