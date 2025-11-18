import React from "react";
import { IMAGE_URL } from "../../../assets/api/Api";
import { FaRegUserCircle } from "react-icons/fa";

export default function UserProfile({ userData }) {
    return (
        <div className='flex flex-row flex-wrap items-center w-full py-3.5 px-3.5 gap-3.5 bg-white'>
            <div className="flex flex-col flex-wrap">
                {userData && userData.data && userData.data.avatar === null ? (
                    <FaRegUserCircle className="w-16 h-16 rounded-full p-2.5 bg-[#F7F7F7]" />
                ): (
                    <img
                        className='w-16 h-16 rounded-full p-2.5 bg-[#F7F7F7] object-cover'
                        src={`${IMAGE_URL}${userData && userData.data && userData.data.avatar}`}
                        alt='user'
                        decoding='async'
                        loading='lazy'
                    />
                )}
            </div>
            <div className="flex flex-col flex-wrap">
                <h4 className='text-base font-semibold'>
                    <span className='text-base font-medium'>Hello,</span> <br />
                    {userData?.data?.user_name}
                </h4>
            </div>
        </div>
    );
}
