import React, { useState } from 'react'
import { CiEdit } from 'react-icons/ci'
import FAQ from './userInfomation/FAQ';
import PersonalInfo from './userInfomation/PersonalInfo';
import { FaXmark } from "react-icons/fa6";
import UserSideBar from './userSlideBar.jsx/UserSileBar';

export default function AccountUserInformationPage() {
    const [onEdit, setOnEdit] = useState(true);
    const [isBankPayment, setIsBankPayment] = useState(false);

    const handleEdit = () => {
        setOnEdit(!onEdit)
    }

    const handleEditCancel = () => {
        setOnEdit(true)
    }

    const handleBankPaymentClose = () => {
        setIsBankPayment(false);
    }

    return (
        <>
            <section className='relative top-0 left-0 right-0 w-full py-5'>
                <div className='max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full relative'>
                    <div className='flex flex-col flex-wrap w-full pb-10 bg-[#F7F7F7] rounded'>
                        <h2 className='text-xl font-bold uppercase text-red-500 py-5 px-5'>My Profile</h2>
                        <div className='grid grid-cols-[24.65%_74%] gap-5 w-full'>

                            <div className='flex flex-col flex-wrap w-full'>
                                <UserSideBar setIsBankPayment={setIsBankPayment} />
                            </div>

                            <div className='flex flex-col flex-wrap w-full bg-white'>
                                <div className='flex flex-row flex-wrap justify-between items-center py-2.5 px-2.5 w-full border-b-2 border-gray-300'>
                                    <span className='text-2xl font-bold'>Personal Info</span>
                                    <button
                                        className='flex flex-row flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded text-red-500 hover:bg-[#F7F7F7]'
                                        onClick={handleEdit}
                                    >
                                        <span className='text-base font-medium'>Edit</span>
                                        <CiEdit className='text-lg' />
                                    </button>
                                </div>
                                <div className='grid grid-cols-2 gap-5 px-2.5 py-2.5 w-full'>
                                    <PersonalInfo onEdit={onEdit} handleEditCancel={handleEditCancel} />
                                    <FAQ />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            {isBankPayment && <div className=' absolute z-[9999] top-0 left-0 right-0 w-full bg-black/85 shadow-lg h-full'>
                <div className='flex flex-col flex-wrap justify-center items-center relative rounded-sm bg-white shadow-lg mt-[200px] w-[40%] h-[400px] mx-auto'>
                    <span className='absolute top-2 right-2' onClick={handleBankPaymentClose}>
                        <FaXmark className='cursor-pointer text-2xl' />
                    </span>
                    <h2 className='text-xl font-semibold'>This service coming soon ...</h2>
                </div>
            </div>}
        </>
    );
}
