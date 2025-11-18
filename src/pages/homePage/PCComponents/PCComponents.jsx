import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import SectionTopBar from "../../../components/allSectionTopBar/SectionTopBar";
import OfferSlider from "../../../components/offerSlider/OfferSlider";
import { AllSliders } from "../../../context/SliderContext";
import SubCategoriesItem from "../../../components/subCategoriesItem/SubCategoriesItem";

const retrievePCComponentsSubCategories = async () => {
    const response = await axo.get("category/subcategory/36");
    return response.data;
}

export default function PCComponents() {

    const sliders = useContext(AllSliders);
    const PCComponentsSliders = sliders.filter((slider) => slider.name === "PCComponentsOfferSlider");

    const { data: PCComponentsSubCategoryItem } = useQuery({
        queryKey: ["PCComponentsSubCategoryItem"],
        queryFn: retrievePCComponentsSubCategories,
    });

    if (!PCComponentsSubCategoryItem) {
        return null;
    }

    const PCComponentsSubCategorySixItem = PCComponentsSubCategoryItem.slice(0, 6);

    return (
        <section className="relative top-0 left-0 right-0 py-5 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <SectionTopBar title={"PC Component’s"} buttonText={"Go To PC Component’s"} link={"/shop/pc-component-s"} />
                    <div className="grid grid-cols-1 lg:grid-cols-[32%_66.6%] gap-x-5 mt-5 w-full">
                        <OfferSlider sliders={PCComponentsSliders} title={"Mulifuntianal Home Bluetooth"} priceText={"Just Price"} price={"4566"} buttonText={"Shop Now"} link={"/"} />
                        <SubCategoriesItem subCategoryItem={PCComponentsSubCategorySixItem} />
                    </div>
                </div>
            </div>
        </section>
    );
}
