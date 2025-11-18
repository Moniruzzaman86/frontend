import React from "react";
import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa6";

export default function MyEasySpace() {
    return (
        <div className='flex flex-col flex-wrap py-3.5 px-3.5 w-full bg-white border-b-2 border-gray-300'>
            <div className='flex flex-row flex-wrap items-center gap-2.5'>
                <FaUser className='text-xl text-red-500' />
                <span className="text-sm font-bold">My easy space</span>
            </div>
            <div className='flex flex-col flex-wrap gap-y-2.5 mt-5 w-full'>
                <h4>
                    <Link
                        className='text-sm font-semibold text-black/80 hover:text-red-500 hover:underline transition-all duration-300'
                        to={'/account/review-and-ratings'}
                    >
                        Review & Ratings
                    </Link>
                </h4>
                <h4>
                    <Link
                        className='text-sm font-semibold text-black/80 hover:text-red-500 hover:underline transition-all duration-300'
                        to={'/account/my-wishlist'}
                    >
                        Wishlist
                    </Link>
                </h4>
                <h4>
                    <Link
                        className='text-sm font-semibold text-black/80 hover:text-red-500 hover:underline transition-all duration-300'
                        to={'/account/notifications'}
                    >
                        All Notifications
                    </Link>
                </h4>
            </div>
        </div>
    );
}