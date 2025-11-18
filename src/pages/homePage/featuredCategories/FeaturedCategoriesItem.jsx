import React from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../../assets/api/Api";

export default function FeaturedCategoriesItem({ categories }) {
    if (!categories) {
        return null;
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-x-2.5 gap-y-16 mt-14 w-full">
            {
                categories.slice(0, 16).map((categori) => (
                    <div key={categori.id} className="flex flex-col flex-wrap w-full rounded-lg bg-[#F1EFE9]">
                        <Link className="flex flex-col flex-wrap pb-5 w-full relative hover:scale-105 transition-all duration-1000" to={`/shop/${categori.category_slug}`}>
                            <div className="flex flex-col flex-wrap justify-center items-center pb-5 w-full border-b border-gray-300 mt-[-40px]">
                                <img className="w-28 h-28 object-cover rounded" src={`${IMAGE_URL}${categori.category_image}`} alt="" />
                            </div>
                            <div className="flex flex-col flex-wrap justify-center items-center text-center mt-5 w-full">
                                <h4 className="text-sm font-bold">{categori.category_name}</h4>
                            </div>
                            <span className="text-base font-semibold tracking-normal leading-normal text-center mt-2">{categori.products_count}</span>
                        </Link>
                    </div>
                ))
            }
        </div>
    );
}
