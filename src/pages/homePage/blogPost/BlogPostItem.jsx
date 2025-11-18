import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function BlogPostItem({ image, title, description, urlLink, icon }) {
    const [showOverlay, setShowOverlay] = useState(false);

    const handleMouseOver = () => {
        setShowOverlay(true);
    };

    const handleMouseOut = () => {
        setShowOverlay(false);
    };

    return (
        <Link
            className="flex flex-col flex-wrap w-full bg-white shadow-lg rounded relative overflow-hidden h-[450px]"
            to={"/"}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
        >
            <div className="flex flex-col flex-wrap w-full py-16 px-2.5 gap-5 relative">
                <div className="flex flex-col flex-wrap justify-center items-center w-28 mx-auto p-5 bg-[#F1F3FF] rounded-full">
                    <img src={image} alt="images" decoding="async" loading="lazy" />
                </div>
                <div className="flex flex-col flex-wrap justify-center items-center text-center gap-2.5 w-full">
                    <h4 className="text-2xl font-bold font-inter">{title}</h4>
                    <p className="text-base font-normal font-inter">{description}</p>
                    <Link className="flex flex-row flex-wrap items-center gap-0.5 text-base font-medium font-inter mt-8" to={"/"}>
                        {urlLink}
                        <span>
                            {icon}
                        </span>
                    </Link>
                </div>
            </div>
            <div className={`absolute top-0 left-0 right-0 bottom-0 w-full bg-blue-600 flex items-center justify-center transition-all duration-500 transform ${showOverlay ? "translate-y-0" : "translate-y-full"}`}>
                <div className="flex flex-col flex-wrap justify-center items-center gap-5 w-full h-full relative text-white">
                    <div className="flex flex-col flex-wrap justify-center items-center w-28 mx-auto p-5 bg-[#F1F3FF] rounded-full">
                        <img src={image} alt="images" decoding="async" loading="lazy" />
                    </div>
                    <div className="flex flex-col flex-wrap justify-center items-center text-center gap-2.5 w-full">
                        <h4 className="text-2xl font-bold font-inter">{title}</h4>
                        <p className="text-base font-normal font-inter">{description}</p>
                        <Link className="flex flex-row flex-wrap items-center gap-0.5 text-base font-medium font-inter mt-8" to={"/"}>
                            {urlLink}
                            <span>
                                {icon}
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </Link>
    );
}
