import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";

export default function SectionTitle({ title, buttonText, path }) {
    const importanceLink = useRef(null);
    const hoverTag = useRef(null);
    useEffect(() => {
        const linkElement = importanceLink.current;
        const hoverElement = hoverTag.current;

        const hoverAnimation = () => {
            gsap.to(hoverElement, { width: '100%', duration: 0.5 });
        };

        const hoverOutAnimation = () => {
            gsap.to(hoverElement, { width: '20%', duration: 0.5 });
        };

        linkElement.addEventListener("mouseover", hoverAnimation);
        linkElement.addEventListener("mouseout", hoverOutAnimation);

        return () => {
            linkElement.removeEventListener("mouseover", hoverAnimation);
            linkElement.removeEventListener("mouseout", hoverOutAnimation);
        };

    }, []);
    return (
        <div className="flex flex-row flex-wrap justify-between items-center w-full">
            <div className="flex flex-col flex-wrap relative">
                <h2 ref={importanceLink} className="text-lg lg:text-xl font-bold">{title}</h2>
                <span ref={hoverTag} className="absolute bottom-[-3px] left-0 right-0 w-[20%] h-[3px] bg-red-500 rounded-s-sm rounded-e-sm"></span>
            </div>
            <div className="flex flex-col flex-wrap">
                <Link className="text-sm lg:text-base font-medium px-2.5 lg:px-5 py-1.5 lg:py-2 rounded border-2 border-black" to={`/shop/${path}`}>{buttonText}</Link>
            </div>
        </div>
    );
}
