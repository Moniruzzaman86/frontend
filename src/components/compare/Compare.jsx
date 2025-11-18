import React from "react";
import { Link } from "react-router-dom";
import { ReactIcons } from "../../assets/lib/ReactIcons";

export default function Compare() {
    const { FaCodeCompare } = ReactIcons;
    return (
        <Link className="flex flex-row flex-wrap items-center gap-x-1.5" to={"/"}>
            <FaCodeCompare className="text-lg" />
            <span className="text-base font-medium">Compare</span>
        </Link>
    );
}