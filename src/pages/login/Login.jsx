import React, {useState} from 'react'
import {FaFacebook, FaGooglePlusG} from 'react-icons/fa'
import {Link} from 'react-router-dom'
import ForgetPassword from '../../components/auth/ForgetPassword'
import LoginForm from '../../components/auth/LoginForm'
import LoginOtp from '../../components/auth/LoginOpt'
import LoginPasword from '../../components/auth/LoginPasword'
const bgimg = '/images/gadgethut-watermark.webp'

export default function Login() {
    const [email, setEmail] = useState()
    const [loginType, setLoginType] = useState('initial')

    return (
        <section className='relative top-0 left-0 right-0 w-full py-5'>
            <div className='max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full'>
                <div className='flex flex-col flex-wrap w-full py-10 bg-[#F7F7F7]'>
                    <div className='flex flex-col flex-wrap mx-auto w-full px-3 md:w-[85%] md:px-0 lg:w-[60%]'>
                        <div className='grid md:grid-cols-[40%_60%] w-full'>
                            <div
                                className='hidden md:flex flex-col flex-wrap justify-end w-full bg-no-repeat bg-[#FFE0E0]'
                                style={{backgroundImage: `url(${bgimg})`}}
                            >
                                <div className='flex flex-col flex-wrap px-5 py-5 w-full text-red-500'>
                                    <h2 className='text-2xl font-semibold'>SIGN IN</h2>
                                    <p className='text-base font-normal mt-2.5'>
                                        Get access to your Orders, Wishlist and Recommendations.
                                    </p>
                                </div>
                            </div>

                            <div className='flex flex-col flex-wrap w-full px-5 py-8 md:px-10 md:py-10 bg-gray-300'>
                                {import.meta.env.VITE_DEMO === 'true' && (
                                    <p className='mb-4 text-sm'>
                                        Portfolio demo: sign in with <b>demo@example.com</b> and <b>demo12345</b>. The first
                                        sign-in can take a minute.
                                    </p>
                                )}
                                {loginType === 'initial' && (
                                    <div className='flex flex-col flex-wrap'>
                                        <LoginForm setLoginType={setLoginType} email={email} setEmail={setEmail} />
                                    </div>
                                )}

                                {loginType === 'password' && <LoginPasword email={email} setLoginType={setLoginType} />}

                                {loginType === 'forgot-password' && (
                                    <ForgetPassword email={email} setLoginType={setLoginType} />
                                )}

                                {/* {loginType === 'otp' && <LoginOtp setLoginType={setLoginType} />} */}

                                <div>
                                    <div className='flex flex-col flex-wrap justify-center items-center w-full pb-5 border-b border-red-500'>
                                        <span className='text-base font-normal'>
                                            New to GadgetHut?{' '}
                                            <Link
                                                className='text-red-500 text-base font-medium hover:underline'
                                                to={'/user/register'}
                                            >
                                                Signup!
                                            </Link>
                                        </span>
                                        <p className='text-center mt-5 text-base font-normal'>
                                            By continuing,you agree to the{' '}
                                            <Link className='text-red-500 hover:underline' to={'/'}>
                                                Terms of Usage
                                            </Link>{' '}
                                            and{' '}
                                            <Link className='text-red-500 hover:underline' to={'/'}>
                                                {' '}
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
