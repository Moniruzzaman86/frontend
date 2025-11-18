import React from "react";
import offer1Img from "/images/offer/offer-4.jpeg"
import offer2Img from "/images/offer/offer-5.jpeg"

export default function DiscountOffer2() {
    return (
        <section className="relative top-0 left-0 right-0 py-5 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-row flex-wrap justify-between items-center w-full bg-[#F5F5F5]">
                    <div className="flex flex-col flex-wrap">
                        <img className="w-72 h-36 object-cover" src={offer1Img} alt="offer1Img" />
                    </div>
                    <div className="flex flex-col flex-wrap gap-y-5">
                        <div className="flex flex-row flex-wrap items-center gap-5">
                            <h4 className="text-2xl font-bold">Sony Headphone</h4>
                            <button className="text-lightRed text-lg font-medium py-2.5 px-6 border-2 border-red-500 rounded-full" type="button">Discount 20%</button>
                        </div>
                        <div className="flex flex-col flex-wrap justify-center items-center">
                            <p className="text-base font-normal">Your out to play or stepping out to make</p>
                        </div>
                    </div>
                    <div className="flex flex-col flex-wrap">
                        <img className="w-72 h-36 object-cover" src={offer2Img} alt="offer2Img" />
                    </div>
                </div>
            </div>
        </section>
    );
}
