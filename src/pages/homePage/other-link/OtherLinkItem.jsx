import React from "react";
import { Link } from "react-router-dom";

export default function OtherLinkItem({ imgPath, title }) {
    return (
        <div className="flex flex-col flex-wrap w-full">
            <Link className="flex flex-row flex-wrap items-center gap-2.5 w-full" to={"/"}>
                <div className="flex flex-col flex-wrap">
                    <img className="w-10 lg:w-16" src={imgPath} alt="img" decoding="async" loading="lazy" />
                </div>
                <div className="flex flex-col flex-wrap">
                    <h4 className="text-xs font-medium font-inter">{title}</h4>
                </div>
            </Link>
        </div>
    );
}