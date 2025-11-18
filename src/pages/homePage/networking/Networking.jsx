import React, { useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import { AllSliders } from "../../../context/SliderContext";
import SectionTopBar from "../../../components/allSectionTopBar/SectionTopBar";
import Section_Top_Wrap from "../../../components/section-wrap/Section_Top_Wrap";
import Section_SubCategories from "../../../components/section-wrap/Section_SubCategories";
import SingleProduct from "../../../components/singleProductItemDesing/SingleProduct";

const retrieveNetworkingProducts = async (subcategory = "") => {
    let url = `${API_URL}product/category/37/limit/8`;
    if (subcategory) {
        url = `${API_URL}subcategory/products/${subcategory}`;
    }
    const response = await axo.get(url);
    return response.data;
}

const retrieveNetworkingSubCategories = async () => {
    const response = await axo.get(`${API_URL}category/subcategory/37`);
    return response.data;
}

export default function Networking () { 

    const sliders = useContext(AllSliders);
    const NetworkingSliders = sliders.filter((slider) => slider.name === "NetworkingGallerySlider");

    const [selectedSubcategory, setSelectedSubcategory] = useState("");
    const [networkingProducts, setNetworkingProducts] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const url = selectedSubcategory ? `${API_URL}subcategory/products/${selectedSubcategory}` : `${API_URL}product/category/37/limit/8`;
            const data = await retrieveNetworkingProducts(selectedSubcategory);
            setNetworkingProducts(data);
        }
        fetchData();
        return () => {
            setNetworkingProducts([]);
        };
    }, [selectedSubcategory]);

    const { data: NetworkingSubCategories } = useQuery({
        queryKey: ["NetworkingSubCategories"],
        queryFn: retrieveNetworkingSubCategories,
    });

    const getTopProducts = () => {
        if (!networkingProducts) {
            return [];
        }
        return networkingProducts.slice().sort((a, b) => b.view - a.view).slice(0, 4);
    }


    if (!NetworkingSubCategories) {
        return null;
    }


    const handleSubcategoryClick = (subcategoryName) => {
        setSelectedSubcategory(subcategoryName);
    }

    return (
        <section className="relative top-0 left-0 right-0 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full px-2.5 py-2.5 bg-[#F3F3F3] rounded-xl">
                    <SectionTopBar
                        title={"Networking"}
                        buttonText={`Go To Networking`}
                        link={`/shop/${"networking"}`}
                    />
                    <div className="grid grid-cols-1 gap-x-5 mt-5 w-full">
                        <div className="block w-full pb-10">
                            <Section_Top_Wrap sliderItem={NetworkingSliders} />
                            <Section_SubCategories subcategories={NetworkingSubCategories} handleSubcategoryClick={handleSubcategoryClick} />
                            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 grid-rows-2 gap-2.5 px-2.5 w-full h-[840px] py-5 rounded bg-white pb-2.5">
                                {networkingProducts && networkingProducts.length > 0 ? (
                                    <>
                                        {networkingProducts.map(product => (
                                            <SingleProduct
                                                key={product.id}
                                                product={product}
                                            />
                                        ))}
                                    </>
                                ) : (
                                    networkingProducts && networkingProducts.map((subcategory) => (
                                        <SingleProduct
                                            key={subcategory.id}
                                            product={subcategory}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
