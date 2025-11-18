import React from "react";
import UserSideBar from "../../accountUserInformationPage/userSlideBar.jsx/UserSileBar";

export default function ReviewRating() {
    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full pb-10 bg-[#F7F7F7] rounded">
                    <h2 className='text-xl font-bold uppercase text-red-500 py-5 px-5'>MY REVIEWS & RATINGS</h2>
                    <div className='grid grid-cols-[24.65%_74%] gap-5 w-full'>
                        <div className='flex flex-col flex-wrap w-full'>
                            <UserSideBar />
                        </div>
                        <div className='flex flex-col flex-wrap w-full bg-white'>
                            <div className='flex flex-row flex-wrap justify-between items-center py-2.5 px-2.5 w-full border-b-2 border-gray-300'>
                                <span className='text-2xl font-bold'>Latest Given Reviews</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}