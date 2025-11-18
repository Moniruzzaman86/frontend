import React from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../assets/api/Api";

export default function SubCategoriesItem({ subCategoryItem }) {
    const slicedSubcategories = subCategoryItem.slice(0, 6);
    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-2.5 lg:gap-5 mt-2.5 w-full">
            {slicedSubcategories.map((category) => (
                <Link
                    key={category.id}
                    to={`/shop/${category.subcategory_slug}`}
                    className="flex flex-row flex-wrap justify-center items-center px-5 w-full h-full bg-[#F1F1F1] rounded-lg shadow-sm hover:shadow-lg transition-all duration-700"
                >
                    <div className="flex flex-col flex-wrap justify-between py-6 w-1/2 h-full">
                        <h4 className="text-xs lg:text-lg font-bold line-clamp-2">{category.subcategory_name}</h4>
                        <span className="text-gray-500 text-xs lg:text-base font-semibold">{category.products_count} Items</span>
                    </div>
                    <div className="flex flex-col flex-wrap justify-center items-end w-1/2 h-full">
                        <img
                            className="w-24 h-24 rounded object-fill m-auto"
                            src={`${IMAGE_URL}${category.subcategory_image}`}
                            alt={category.subcategory_name || ""}
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                </Link>
            ))}
        </div>
    );
}
