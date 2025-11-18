import React from "react";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import CampaignProduct from "../../../components/CampaignProduct/CampaignProduct";
import SubCategoriesItem from "../../../components/subCategoriesItem/SubCategoriesItem";

const retrieveCampaign2 = async () => {
    const response = await axo.get(`${API_URL}section/two`);
    return response.data;
}

const retrieveCampaign2SubCategories = async () => {
    const response = await axo.get(`${API_URL}category/subcategory/41`);
    return response.data;
}

export default function Campaign2() {
    const {data: Campaign2Product} = useQuery({
        queryKey: ["Campaign2Product"],
        queryFn: retrieveCampaign2
    });
    const { data: Campaign2SubCategories } = useQuery({
        queryKey: ["Campaign2SubCategories"],
        queryFn: retrieveCampaign2SubCategories,
    });
    if (!Campaign2SubCategories) {
        return null;
    }
    return (
        <section className="relative top-0 left-0 right-0 py-5 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[66.6%_32%] gap-5 w-full">
                    <SubCategoriesItem subCategoryItem={Campaign2SubCategories} />
                    <CampaignProduct campaign={Campaign2Product} />
                </div>
            </div>
        </section>
    );
}
