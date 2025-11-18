import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../assets/api/Api";

export default function CampaignProduct({ campaign }) {
    if (!campaign || campaign.length === 0) {
        return null;
    }
    const campaignObject = campaign[campaign.length - 1];
    const { image, start_date, end_date } = campaignObject;
    const calculateTimeRemaining = () => {
        const startDate = new Date(start_date).getTime();
        const endDate = new Date(end_date).getTime();
        const now = new Date().getTime();
        let distance = endDate - now;
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        return { days, hours, minutes, seconds };
    };
    const [timeRemaining, setTimeRemaining] = useState(calculateTimeRemaining());
    useEffect(() => {
    const intervalId = setInterval(() => {
        setTimeRemaining(prevState => {
            return calculateTimeRemaining();
        });
    }, 1000);
    return () => {
        clearInterval(intervalId);
    };
}, [start_date, end_date]);

    return (
        <>
            <div className="flex flex-col flex-wrap justify-center items-center w-full bg-cover bg-center bg-no-repeat min-h-[360px] rounded relative" style={{ backgroundImage: `url(${IMAGE_URL}${image})` }}>
                <div className="flex flex-col flex-wrap justify-center items-center gap-y-2.5 w-full h-full text-lightRed">
                    <h4 className="text-2xl font-bold uppercase">Limited time offer</h4>
                    <h3 className="uppercase text-base font-medium">premium Audio</h3>
                    <h2 className="uppercase text-base font-medium">Quality Headphones</h2>
                    <div className="flex flex-row flex-wrap gap-x-8">
                        <div className="flex flex-col flex-wrap justify-center items-center gap-y-1 bg-red-500 text-white px-4 py-1 rounded">
                            <b>{timeRemaining.days}</b>
                            <span>Days</span>
                        </div>
                        <div className="flex flex-col flex-wrap justify-center items-center gap-y-1 bg-red-500 text-white px-4 py-1 rounded">
                            <b>{timeRemaining.hours}</b>
                            <span>Hours</span>
                        </div>
                        <div className="flex flex-col flex-wrap justify-center items-center gap-y-1 bg-red-500 text-white px-4 py-1 rounded">
                            <b>{timeRemaining.minutes}</b>
                            <span>Minutes</span>
                        </div>
                        <div className="flex flex-col flex-wrap justify-center items-center gap-y-1 bg-red-500 text-white px-4 py-1 rounded">
                            <b>{timeRemaining.seconds}</b>
                            <span>Seconds</span>
                        </div>
                    </div>
                    <div className="flex flex-row flex-wrap gap-x-8 mt-5">
                        <Link className="bg-lightRed text-white py-2 px-3 rounded text-base font-medium bg-red-500" to={"/"}>Read More</Link>
                        <Link className="bg-white text-black py-2 px-3 rounded text-base font-medium" to={"/"}>Add To Cart</Link>
                    </div>
                </div>
            </div>
        </>
    );
}
