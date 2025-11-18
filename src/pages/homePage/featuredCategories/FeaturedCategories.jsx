import React, { useContext } from "react";
import { AllCategorie } from "../../../context/CategoriesContext";
import FeaturedCategoriesItem from "./FeaturedCategoriesItem";

export default function FeaturedCategories() {
    const categories = useContext(AllCategorie);

    return (
        <section className="relative top-0 left-0 right-0 lg:py-5 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <div className="flex flex-col flex-wrap justify-center items-center gap-y-2.5 pb-2.5 border-b w-full">
                        <h2 className="text-xl lg:text-2xl font-bold tracking-normal leading-normal uppercase">
                            Featured categories
                        </h2>
                        <p className="text-sm lg:text-lg font-normal tracking-normal leading-normal text-center">Get your desired product from featured category</p>
                    </div>
                    <FeaturedCategoriesItem categories={categories} />
                </div>
            </div>
        </section> 
    );
}

