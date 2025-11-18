import React from "react";
import { Link } from "react-router-dom";

export default function BrandsList({ brandImg }) {
    return (
        <>
            <div className="flex flex-col flex-wrap justify-between items-center">

                <Link className="block w-full" to={"/"}>
                    <img className="w-28" src={brandImg} alt="image" decoding="async" loading="lazy" />
                </Link>

            </div>
        </>
    )
}