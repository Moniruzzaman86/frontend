import React from "react";
import offer1 from "/images/offer/offer-1.png";
import offer2 from "/images/offer/offer-2.png";

export default function ProductsOffers() {
    return (
        <section className="relative top-0 left-0 right-0 w-full pb-2.5 lg:py-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-row flex-wrap justify-around items-center w-full overflow-hidden">
                    <div className="flex flex-row flex-wrap justify-around items-center py-1.5 w-full bg-black rounded overflow-hidden hover:scale-105 transition-all duration-1000">
                        <div className="flex flex-col flex-wrap">
                            <img className="w-12 lg:w-32" src={offer1} alt="image" decoding="async" loading="lazy" />
                        </div>
                        <div className="flex flex-col flex-wrap">
                            <h4 className="text-white text-xs lg:text-4xl font-bold font-inter">গ্রোসারিতে বাজারের <span className="text-[#FDDD00]">সেরা অফার</span></h4>
                        </div>
                        <div className="flex flex-col flex-wrap">
                            <img className="w-12 lg:w-32" src={offer2} alt="image" decoding="async" loading="lazy" />
                        </div>
                    </div>

                </div>
            </div>
        </section >
    );
}
