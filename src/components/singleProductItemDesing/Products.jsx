import React from "react";
import { Link } from "react-router-dom";
import { TbCurrencyTaka } from "react-icons/tb";
import { IMAGE_URL } from "../../assets/api/Api";
import { FaStar } from "react-icons/fa";

export default function Products({ items }) {
    return (
        <>
            {!items || items.length === 0 ? (
                <div>No products found.</div>
            ) : (
                <div className="flex flex-col flex-wrap px-2.5 py-2.5 lg:py-4 w-full bg-white shadow-md rounded hover:shadow-2xl transition-all duration-1000">
                    <Link className="flex flex-col flex-wrap justify-center items-center w-full" to={"/"}>
                        <img className="w-full lg:w-40 h-36 lg:h-40 object-cover" src={`${IMAGE_URL}${items.product_image}`} alt="" />
                    </Link>
                    <div className="flex flex-col flex-wrap justify-center items-center gap-y-2.5 w-full">
                        <h4 className="text-sm lg:text-xl font-semibold tracking-normal leading-normal line-clamp-1">
                            <Link to={`/product/${items.product_slug}`}>{items.product_name}</Link>
                        </h4>
                        <span className="flex flex-row flex-wrap items-center gap-x-2.5 text-base font-bold text-yellow-400">
                            <FaStar className="text-base" />
                            <FaStar className="text-base" />
                            <FaStar className="text-base" />
                            <FaStar className="text-base" />
                        </span>
                        <span className="flex flex-row flex-wrap items-center justify-between gap-x-2.5">
                            <del className="flex flex-row flex-wrap items-center text-[10px] lg:text-sm font-bold mt-[3px]">
                                <TbCurrencyTaka className="text-base lg:text-xl font-bold" />
                                {items.product_price}
                            </del>
                            <span className="flex flex-row flex-wrap items-center text-xs lg:text-base font-bold">
                                <TbCurrencyTaka className="text-base lg:text-2xl font-bold" />
                                {items.final_price}
                            </span>
                        </span>
                    </div>
                </div>
            )}
        </>
    );
}
