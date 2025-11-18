import React from "react";
import { Link } from "react-router-dom";
import { GoShareAndroid } from "react-icons/go";

export default function Share() {
    return (
        <Link className="flex flex-row flex-wrap items-center gap-x-1.5" to={"/"}>
            <GoShareAndroid className="text-xl" />
            <span className="text-base font-medium">Share</span>
        </Link>
    )
}