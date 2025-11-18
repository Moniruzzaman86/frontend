import React, { useRef } from "react";
import { Link } from "react-router-dom";

export default function SectionTopBar({ title, buttonText, link }) {
    const titleRef = useRef(null);
    const handleMouseOver = () => {
        titleRef.current.classList.add("after:w-full");
    };
    const handleMouseOut = () => {
        titleRef.current.classList.remove("after:w-full");
    }
    return (
        <div className="flex flex-row flex-wrap items-center justify-between w-full">
            <h2
                ref={titleRef}
                className="text-base lg:text-2xl tracking-normal leading-normal font-semibold relative after:absolute after:bottom-[-2px] lg:after:bottom-0 after:left-0 after:w-10 after:h-1 after:bg-lightRed after:transition-all after:duration-1000"
                onMouseOver={handleMouseOver}
                onMouseOut={handleMouseOut}
            >
                {title}
            </h2>
            <Link className={"text-xs lg:text-base font-medium tracking-normal leading-normal py-1.5 lg:py-2 px-2 lg:px-5 rounded border-2 border-black"} to={link}>
                {buttonText}
            </Link>
        </div>
    );
}
