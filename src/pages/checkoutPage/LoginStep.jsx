import React from "react";
import { Link } from "react-router-dom";
import { IoCheckmarkCircleOutline } from "react-icons/io5";

export default function LoginStep({ user, loginStep, setLoginStep, setStep }) {
    return (
        <div className="flex flex-col flex-wrap w-full">
            {user ? (
                // User is logged in
                <div className="flex flex-col flex-wrap w-full">
                    <div className="flex flex-row flex-wrap items-center gap-2.5 w-full text-white bg-black py-4 px-5 cursor-pointer">
                        <span className="text-base font-semibold">1</span>
                        <span className="text-sm font-semibold">LOGIN</span>
                    </div>
                    {loginStep === 1 && (
                        <div className="grid grid-cols-3 w-full py-5 px-5 bg-[#F7F7F7]">
                            <div className="flex flex-col flex-wrap gap-y-5 w-full">
                                <span className="text-sm font-medium text-black/60">Name: <span>{user.user_name}</span></span>
                                {/* <span className="text-sm font-medium text-black/60">Phone: <span>{user.phone}</span></span> */}
                                <span className="text-sm font-medium text-black/60">Email: <span>{user.user_email}</span></span>
                            </div>
                            <div className="flex flex-col flex-wrap w-full pr-5 gap-y-3">
                                <h4 className="text-base font-medium text-black/70">Advantages of our secure login</h4>
                                <p className="text-sm font-normal text-justify">Easy Track Orders, Hassle free Returns Get Relevant Alerts and Recommendation Wishlist, Reviews, Ratings and more.</p>
                            </div>
                            <div className="flex flex-col flex-wrap items-center w-full">
                                <button className="text-white px-5 bg-red-500 transition-all duration-500 mt-5 hover:bg-black text-center py-2.5 w-[60%]" type="button" onClick={() => {
                                    setLoginStep(2);
                                    setStep("adresses");
                                }}>Continue Checkout</button>
                            </div>
                        </div>
                    )}
                    {loginStep === 2 && (
                        <div className="flex flex-row flex-wrap justify-between items-center py-5 px-5 w-full bg-[#F7F7F7]">
                            <div className="flex flex-col flex-wrap">
                                <div className="flex flex-row flex-wrap items-center gap-x-2.5">
                                    <span>
                                        <IoCheckmarkCircleOutline className="text-3xl text-green-400" />
                                    </span>
                                    <span className="text-base font-medium">{user.user_name}</span>
                                </div>
                            </div>
                            <div className="flex flex-col flex-wrap">
                                <button className="border border-red-500 text-red-500 px-3.5 py-1 text-base font-medium" type="button" onClick={() => setLoginStep(1)}>Change</button>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                // User is not logged in
                <div className="flex flex-col flex-wrap w-full">
                    <div className="flex flex-row flex-wrap items-center gap-2.5 w-full text-white bg-black py-4 px-5 cursor-pointer">
                        <span className="text-base font-semibold">1</span>
                        <span className="text-sm font-semibold">ARE YOU A NEW CUSTOMER?</span>
                    </div>
                    <div className="flex flex-col flex-wrap w-full py-5 px-5 bg-[#F7F7F7]">
                        <span className="text-sm font-medium text-black/60">Click below to get started</span>
                        <Link className="text-white bg-red-500 transition-all duration-500 mt-5 hover:bg-black w-[18%] text-center py-2.5" to={"/user/login"}>SIGN UP / LOG IN</Link>
                    </div>
                </div>
            )}
        </div>
    );
}
