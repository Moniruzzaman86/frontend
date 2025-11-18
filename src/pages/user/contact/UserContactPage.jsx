import React from "react";
import { Link } from "react-router-dom";
import { PiChatsCircleFill } from "react-icons/pi";
import { ImPhone } from "react-icons/im";

export default function UserContactPage() {
    return (
        <section className="relative top-0 left-0 right-0 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full py-10 px-5 bg-[#F7F7F7]">
                    <div>
                        <h2 className="text-xl font-bold text-red-500 uppercase">contact us</h2>
                    </div>
                    <div className="flex flex-col items-center border-b border-black/60 pt-10 pb-5">
                        <h4 className="text-xl font-medium uppercase text-black/60">help center</h4>
                    </div>
                    <div className="flex flex-row flex-wrap justify-between items-center w-[60%] mt-10 mx-auto">
                        <div className="flex flex-col flex-wrap border border-red-500 w-[48%] pt-[55px]">
                            <span className="flex flex-col flex-wrap justify-end items-end mr-2.5">
                                <PiChatsCircleFill className="text-red-500 text-[65px]" />
                            </span>
                            <div className="w-[80%] mx-auto pb-10">
                                <h4 className="text-red-500 text-2xl font-medium">Chat Right Now</h4>
                                <p className="text-base font-normal text-red-500">We are always besides to resolve your queries. Click below to proceed.</p>
                            </div>
                            <Link className="flex flex-col flex-wrap justify-end items-end w-full py-2.5 bg-red-500 text-white" to={"/"}>
                                <span className="text-xl font-medium uppercase mr-2.5">Chat!</span>
                            </Link>
                        </div>
                        <div className="flex flex-col flex-wrap border border-black w-[48%] pt-10">
                            <span className="flex flex-col flex-wrap justify-end items-end mr-2.5">
                                <ImPhone className="text-black text-6xl" />
                            </span>
                            <div className="w-[80%] mx-auto pb-10">
                                <h4 className="text-black text-2xl font-medium">Let Us Call You</h4>
                                <p className="text-base font-normal text-black">Allow us to know your issue, and we would reach you over a call. Click below to proceed.</p>
                            </div>
                            <Link className="flex flex-col flex-wrap justify-end items-end w-full py-2.5 bg-black text-white" to={"/"}>
                                <span className="text-xl font-medium uppercase mr-2.5">Call!</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}