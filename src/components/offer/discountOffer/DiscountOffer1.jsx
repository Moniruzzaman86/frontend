import React from "react";
import { FaChevronRight } from "react-icons/fa6";
import offer3 from "/images/offer/offer-3.png";

export default function DiscountOffer1() {
    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full rounded bg-gradient-to-r from-blue-600 to-blue-800">
                    <div className="flex flex-row flex-wrap w-full h-full relative hover:scale-105 transition-all duration-1000">
                        <div
                            className="flex flex-col flex-wrap justify-center items-center w-[25%] relative">
                            <img className="w-60 h-24 absolute bottom-0" src={offer3} alt="image" decoding="async" loading="lazy"/>
                        </div>
                        <span className="bg-yellow-500 w-[4px] h-[80%] block absolute left-[25%] top-[14%]"></span>
                        <div
                            className="flex flex-col flex-wrap justify-center items-center gap-2.5 w-[25%]">
                            <h4 className="text-white text-xl font-bold font-inter">Apply today and get</h4>
                            <h2 className="text-[#FFC700] text-4xl font-bold font-inter uppercase">20% Back</h2>
                        </div>
                        <div
                            className="flex flex-col flex-wrap justify-center items-center w-[25%] py-5">
                            <p className="text-white text-base font-medium font-inter">Lorem ipsum, dolor sit amet
                                consectetur adipisicing elit. Officiis inventore expedita veniam voluptatum sit
                                numquam.</p>
                        </div>
                        <div
                            className="flex flex-col flex-wrap justify-center items-center w-[25%]">
                            <button
                                className="flex flex-row flex-wrap items-center text-black text-base font-semibold font-inter bg-[#FFC700] px-10 py-4 rounded-full"
                                type="button">
                                Learn More
                                <span>
                                <FaChevronRight size={16} color="#000000"/>
                            </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}