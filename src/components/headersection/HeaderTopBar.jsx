import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";

function HeaderTopContact({ subtitle, path, variants, children }) {
    return (
        <div className="flex flex-row flex-wrap items-center gap-x-2.5">
            <span className={`${variants} flex flex-row flex-wrap gap-1.5`}>
                <h4>{subtitle}</h4>
                <Link to={path}>
                    {children}
                </Link>
            </span>
        </div>
    );
}

function HeaderTopImportanceLinks({ path, variants, children }) {
    const importanceLink = useRef(null);
    const hoverTag = useRef(null);

    useEffect(() => {
        const linkElement = importanceLink.current;
        const hoverElement = hoverTag.current;

        const hoverAnimation = () => {
            gsap.to(hoverElement, { width: '100%', duration: 0.5 });
        };

        const hoverOutAnimation = () => {
            gsap.to(hoverElement, { width: '0', duration: 0.5 });
        };

        linkElement.addEventListener("mouseover", hoverAnimation);
        linkElement.addEventListener("mouseout", hoverOutAnimation);

        return () => {
            linkElement.removeEventListener("mouseover", hoverAnimation);
            linkElement.removeEventListener("mouseout", hoverOutAnimation);
        };
    }, []);

    return (
        <div className="flex flex-row flex-wrap gap-x-2.5 relative">
            <Link ref={importanceLink} to={path} className={variants}>
                {children}
            </Link>
            <span
                ref={hoverTag}
                className="bg-red-600 h-[3px] absolute bottom-[-2px] left-0 right-0 w-0 rounded-s-sm rounded-e-sm"
            ></span>
        </div>
    );
}

export default function HeaderTopBar() {
    return (
        <div className='flex flex-col flex-wrap w-full'>
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="hidden lg:flex flex-row flex-wrap justify-between items-center w-full">
                    <div className="flex flex-row flex-wrap justify-center items-center lg:gap-x-2.5 xl:gap-x-5 w-full lg:w-auto">
                        <HeaderTopContact subtitle={"Call us"} path={"tel:+880 1934-052929"} variants={"text-sm xl:text-base font-semibold xl:font-medium"}>
                            +880 1934-052929
                        </HeaderTopContact>
                        <span>|</span>
                        <HeaderTopContact path={"/profile"} variants={"text-sm xl:text-base font-semibold xl:font-medium"}>
                            My Account
                        </HeaderTopContact>
                    </div>
                    <div className="flex flex-row flex-wrap justify-center items-center gap-x-5 w-full lg:w-auto">
                        <HeaderTopImportanceLinks path={"/track-order"} variants={"text-sm xl:text-base font-semibold xl:font-medium"}>
                            Track Order
                        </HeaderTopImportanceLinks>
                        <HeaderTopImportanceLinks path={"/pre-registration"} variants={"text-sm xl:text-base font-semibold xl:font-medium"}>
                            Pre-Registration
                        </HeaderTopImportanceLinks>
                        <HeaderTopImportanceLinks path={"/retailer-request"} variants={"text-sm xl:text-base font-semibold xl:font-medium"}>
                            Retailer Request
                        </HeaderTopImportanceLinks>
                    </div>
                </div>
            </div>
        </div>
    );
}
