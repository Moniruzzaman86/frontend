import React, { useState, useEffect } from "react";

export default function LimitedTimeOffer() {
    const [currentTime, setCurrentTime] = useState(getCurrentTime());
    function getCurrentDate() {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const currentDate = new Date().toLocaleDateString(undefined, options);
        return currentDate;
    }
    function getCurrentTime() {
        const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        return currentTime;
    }
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(getCurrentTime());
        }, 1000);
        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[18%_64%_18%] w-full bg-[#EEEEEE] relative overflow-hidden">
                    <div className="flex flex-col flex-wrap justify-center items-center py-3 lg:py-5 text-white bg-[#233141] text-sm font-bold font-inter relative after:absolute after:top-[-3%] after:right-[-3%] after:w-4 after:h-[103%] after:bg-[#233141] after:rotate-[10deg] after:z-50">
                        <p className="tetx-sm font-medium tracking-normal leading-normal">{getCurrentDate()}</p>
                    </div>
                    <div className="marquee-container flex justify-start items-center py-2.5 overflow-hidden">
                        <marquee behavior='scroll' direction='left' scrollamount='3'>
                            <p className="text-sm lg:text-lg font-normal tracking-normal leading-normal">
                                Wrap / new offers Gifts Every Single Day On Weekends - Coupon Code : <span className="text-lightRed">programmerwebrm</span>
                            </p>
                        </marquee>
                    </div>
                    <div className="flex flex-col flex-wrap justify-center items-center py-3 lg:py-5 text-white bg-[#DA2C2F] text-sm font-bold font-inter relative before:absolute before:top-[-3%] before:left-[-3%] before:w-0 lg:before:w-4 before:h-[106%] before:bg-[#DA2C2F] before:rotate-[10deg] before:z-50">
                        <p className="text-sm font-medium tracking-normal leading-normal">{currentTime}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
