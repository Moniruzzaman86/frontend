import React, { useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import { AllSliders } from "../../../context/SliderContext";
import SectionTopBar from "../../../components/allSectionTopBar/SectionTopBar";
import Section_Top_Wrap from "../../../components/section-wrap/Section_Top_Wrap";
import Section_SubCategories from "../../../components/section-wrap/Section_SubCategories";
import SingleProduct from "../../../components/singleProductItemDesing/SingleProduct";

const retrieveLaptopDesktopsProducts = async (subcategory = "") => {
    let url = `${API_URL}product/category/35/limit/8`;
    if (subcategory) {
        url = `${API_URL}subcategory/products/${subcategory}`;
    }
    const response = await axo.get(url);
    return response.data;
}

const retrieveLaptopDesktopsProductSubCategories = async () => {
    const response = await axo.get(`${API_URL}category/subcategory/35`);
    return response.data;
}

export default function LaptopDesktops() {
    
    const sliders = useContext(AllSliders);
    const LaptopDesktopsSliders = sliders.filter((slider) => slider.name === "LaptopDesktopsGallerySlider");
    const [selectedSubcategory, setSelectedSubcategory] = useState("");
    const [LaptopDesktopsProducts, setLaptopDesktopsProducts] = useState([]);


    useEffect(() => {
        async function fetchData() {
            selectedSubcategory ? `${API_URL}subcategory/products/${selectedSubcategory}` : `${API_URL}product/category/33/limit/8`;
            const data = await retrieveLaptopDesktopsProducts(selectedSubcategory);
            setLaptopDesktopsProducts(data);
        }
        fetchData();
        return () => {
            setLaptopDesktopsProducts([]);
        };
    }, [selectedSubcategory]);



    const { data: LaptopDesktopsProductSubCategories } = useQuery({
        queryKey: ["LaptopDesktopsProductSubCategories"],
        queryFn: retrieveLaptopDesktopsProductSubCategories,
    });


    const getTopProducts = () => {
        if (!LaptopDesktopsProducts) {
            return [];
        }
        return LaptopDesktopsProducts.slice().sort((a, b) => b.view - a.view).slice(0, 4);
    }
    
    if (!LaptopDesktopsProductSubCategories) {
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
                        title={"Laptop & Desktop’s"}
                        buttonText={`Go To Laptop & Desktop’s`}
                        link={`/shop/${"laptop-desktop-s"}`}
                    />
                    <div className="grid grid-cols-1 gap-x-5 mt-5 w-full">
                        <div className="block w-full">
                            <Section_Top_Wrap sliderItem={LaptopDesktopsSliders} />
                            <Section_SubCategories subcategories={LaptopDesktopsProductSubCategories} handleSubcategoryClick={handleSubcategoryClick} />
                            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 grid-rows-2 gap-2.5 px-2.5 w-full h-[840px] py-5 rounded bg-white pb-2.5">
                                {LaptopDesktopsProducts && LaptopDesktopsProducts.length > 0 ? (
                                    <>
                                        {LaptopDesktopsProducts.map(product => (
                                            <SingleProduct
                                                key={product.id}
                                                product={product}
                                            />
                                        ))}
                                    </>
                                ) : (
                                    LaptopDesktopsProducts && LaptopDesktopsProducts.map((subcategory) => (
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
