import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import SectionTopBar from "../../../components/allSectionTopBar/SectionTopBar";
import OfferSlider from "../../../components/offerSlider/OfferSlider";
import { AllSliders } from "../../../context/SliderContext";
import SubCategoriesItem from "../../../components/subCategoriesItem/SubCategoriesItem";

const retrieveAccessoriesSubCategories = async () => {
    const response = await axo.get("category/subcategory/38");
    return response.data;
}

export default function SequrityComponents() {

    const sliders = useContext(AllSliders);
    const SequrityComponentSliders = sliders.filter((slider) => slider.name === "SequrityComponentsSliderSlider");

    const { data: SequrityComponentSubCategoryItem } = useQuery({
        queryKey: ["SequrityComponentSubCategoryItem"],
        queryFn: retrieveAccessoriesSubCategories,
    });

    if (!SequrityComponentSubCategoryItem) {
        return null;
    }

    const SequrityComponentSubCategorySixItem = SequrityComponentSubCategoryItem.slice(0, 6);

    return (
        <section className="relative top-0 left-0 right-0 py-5 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <SectionTopBar title={"Sequrity & Component’s"} buttonText={"Go To Sequrity & Component’s"} link={"/shop/pc-component’s"} />
                    <div className="grid grid-cols-1 lg:grid-cols-[35%_63.6%] gap-x-5 mt-5 w-full">
                        <OfferSlider sliders={SequrityComponentSliders} title={"Mulifuntianal Home Bluetooth"} priceText={"Just Price"} price={"6546"} buttonText={"Shop Now"} link={"/"} />
                        <SubCategoriesItem subCategoryItem={SequrityComponentSubCategorySixItem} />
                    </div>
                </div>
            </div>
        </section>
    );
}
