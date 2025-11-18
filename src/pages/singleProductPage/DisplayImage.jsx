import React from "react";

export default function DisplayImage({ currentImage, percentage }) {
    return (
        <div className="flex flex-col flex-wrap bg-gray-200/50 rounded w-full h-[550px] cursor-pointer relative">
            <span className="text-white text-base font-normal text-center rounded bg-red-500 py-1.5 w-[13.5%] rotate-90 absolute top-4 left-[-15px]">sale!</span>
            <div className="flex flex-col flex-wrap m-auto w-[80%] h-[80%]">
                <img className="w-full h-full object-contain" src={currentImage} alt="" loading="lazy" decoding="async" />
            </div>
            <span className="bg-yellow-400 w-[18%] py-2 px-2.5 text-center rounded text-base font-medium text-white absolute top-0 right-0">{percentage}% off</span>
        </div>
    );
}