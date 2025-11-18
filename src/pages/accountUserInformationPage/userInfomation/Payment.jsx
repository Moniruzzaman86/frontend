import React from "react";
import { Link } from "react-router-dom";
import { MdPayment } from 'react-icons/md'

export default function Payment({ onBankPayment }) {
    const handleBankPayment = () => {
        onBankPayment(true);
    }
    return (
        <div className='flex flex-col flex-wrap py-3.5 px-3.5 w-full bg-white border-b-2 border-gray-300'>
            <div className='flex flex-row flex-wrap items-center gap-2.5'>
                <MdPayment className='text-xl text-red-500' />
                <span className="text-sm font-bold">Payments</span>
            </div>
            <div className='flex flex-col flex-wrap justify-start items-start mt-5 w-full'>
                <button
                    className='text-sm font-semibold text-black/80 hover:text-red-500 hover:underline transition-all duration-300'
                    type="button"
                    onClick={handleBankPayment}
                >
                    Bank Account
                </button>
            </div>
        </div>
    );
}