import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { TbCurrencyTaka } from "react-icons/tb";
import { FaStar } from "react-icons/fa";
import FeaturedSlider from "./FeaturedSlider";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import { IMAGE_URL } from "../../../assets/api/Api";
import { AllSliders } from "../../../context/SliderContext";
import SingleProduct from "../../../components/singleProductItemDesing/SingleProduct";

const retrieveBestDealsProducts = async () => {
    const response = await axo.get(`${ API_URL }product/category/42/limit/4`);
    return response.data;
};

const retrieveBestSellersProducts = async () => {
    const response = await axo.get(`${ API_URL }product/category/43/limit/4`);
    return response.data;
};

export default function FeaturedProducts () {
    const sliders = useContext(AllSliders);
    const [activeTab, setActiveTab] = useState("BestDeals");
    const { data: bestDealsProducts } = useQuery({
        queryKey: ["BestDealsProducts"],
        queryFn: retrieveBestDealsProducts,
    });
    const { data: bestSellersProducts } = useQuery({
        queryKey: ["BestSellersProducts"],
        queryFn: retrieveBestSellersProducts,
    });

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    return (
        <section className="relative top-0 left-0 right-0 pb-5 lg:pb-10 w-full">
            <div className="max-w-screen-2xl container px-2.5 lg:px-5 mx-auto w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <div className="flex flex-row flex-wrap justify-between items-center w-full">
                        <div className="flex flex-col flex-wrap">
                            <h2 className="text-xl lg:text-4xl font-bold lg:font-medium tracking-normal leading-normal">
                                Featured Products
                            </h2>
                        </div>
                        <div className="flex flex-row flex-wrap items-center gap-x-8 mt-3">
                            <button
                                className={`text-base lg:text-xl font-semibold tracking-normal leading-normal uppercase ${ activeTab === "BestDeals" ? "text-blue-500 border-b-2 border-red-500" : "text-gray-500"
                                    }`}
                                type="button"
                                onClick={() => handleTabChange("BestDeals")}
                            >
                                Best Deals
                            </button>
                            <button
                                className={`text-base lg:text-xl font-semibold tracking-normal leading-normal uppercase ${ activeTab === "BestSellers"
                                        ? "text-blue-500 border-b-2 border-red-500"
                                        : "text-gray-500"
                                    }`}
                                type="button"
                                onClick={() => handleTabChange("BestSellers")}
                            >
                                Best Sellers
                            </button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-[32%_66%] gap-5 mt-5 w-full xl:min-h-[370px] xl:max-h-[370px] xl:h-[370px]">
                        <div className="block w-full h-full min-h-full max-h-full">
                            <FeaturedSlider sliders={sliders} />
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-5 w-full h-full min-h-full max-h-full">
                            {activeTab === "BestDeals" &&
                                bestDealsProducts &&
                                bestDealsProducts.map((product) => (
                                    <SingleProduct key={product.id} product={product} />
                                ))}
                            {activeTab === "BestSellers" &&
                                bestSellersProducts &&
                                bestSellersProducts.map((product) => (
                                    <SingleProduct key={product.id} product={product} />
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
