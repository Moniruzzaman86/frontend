import React from "react";
import { Link } from "react-router-dom";

export default function SupportItem({ icon, title, subtitle }) {
    return (
        <div className="flex flex-row flex-wrap gap-2.5 px-4 py-4 rounded bg-white/50 shadow-lg hover:shadow-2xl transition-all duration-1000">
            <div className="flex flex-col flex-wrap">
                <Link className="text-white bg-[#F17E23] block p-2.5 rounded-full" to={"/"}>
                    {icon}
                </Link>
            </div>
            <div className="flex flex-col flex-wrap text-black">
                <h4 className="text-base font-bold font-inter">{title}</h4>
                <h6 className="text-sm font-normal font-inter">{subtitle}</h6>
            </div>
        </div>
    );
}
