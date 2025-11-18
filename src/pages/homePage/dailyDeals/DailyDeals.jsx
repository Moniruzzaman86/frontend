import React from "react";
import SectionTitle from "../../../components/sectionTittle/SectionTitle";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import offerImg from "/images/offer/offer.png";
import DailyDealsNewArrival from "../../../components/singleProductItemDesing/DailyDealsNewArrival";
import SingleProduct from "../../../components/singleProductItemDesing/SingleProduct";

const retrieveDailyDealProducts = async () => {
    const response = await axo.get(`${API_URL}product/category/30/limit/4`);
    return response.data;
}

export default function DailyDeals() {
    const { data: DailyDealProducts } = useQuery({
        queryKey: ["DailyDealProducts"],
        queryFn: retrieveDailyDealProducts,
    });

    const firstProduct = Array.isArray(DailyDealProducts) && DailyDealProducts.length > 0 ? DailyDealProducts[0] : null;

    return (
        <section className="relative top-0 left-0 right-0 w-full py-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap py-5 lg:px-2.5 w-full">
                    <SectionTitle title={firstProduct && firstProduct.category.category_name} path={firstProduct && firstProduct.category.category_slug} buttonText={"View All"} />
                    <div className="grid grid-cols-1 lg:grid-cols-[20%_78.2%] xl:grid-cols-[19%_80.25%] gap-x-2.5 w-full mt-5 lg:min-h-[350px] lg:max-h-[350px] lg:h-[350px] xl:min-h-[390px] xl:max-h-[390px] xl:h-[390px]">
                        <Link className="flex flex-col flex-wrap w-full min-h-full max-h-full h-full relative overflow-hidden">
                            <img className="w-full min-h-full max-h-full h-full rounded hover:scale-110 duration-1000 transition-all" src={offerImg} alt="" loading="lazy" decoding="async" />
                        </Link>
                        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 w-full min-h-full max-h-full h-full">
                            {
                                DailyDealProducts && DailyDealProducts.map((product) => {
                                    return <SingleProduct key={product.id} product={product} />
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
