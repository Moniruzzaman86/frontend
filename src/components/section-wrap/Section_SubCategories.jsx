import React from "react";
import { Link } from "react-router-dom";

export default function Section_SubCategories({ subcategories, handleSubcategoryClick }) {
    return (
        <div className="flex flex-row flex-wrap w-full py-5 relative">
            <div className="flex w-[95%]">
                {
                    subcategories.map((subcategory) => (
                        <div
                            className="flex flex-row flex-wrap items-center gap-x-1 lg:gap-x-2.5 pe-4 cursor-pointer"
                            key={subcategory.id}
                            onClick={() => handleSubcategoryClick(subcategory.subcategory_slug)}
                        >
                            <div className="flex flex-col flex-wrap">
                                <h4 className="text-lg font-medium">{subcategory.subcategory_name}</h4>
                            </div>
                        </div>
                    ))
                }
            </div>
            <div className="flex flex-col items-end w-[5%]">
                <Link className="text-base font-bold text-yellow-500" to={"/shop/phone-tablet-s"}>See All</Link>
            </div>
        </div>
    );
}
