import React from "react";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import CampaignProduct from "../../../components/CampaignProduct/CampaignProduct";
import SubCategoriesItem from "../../../components/subCategoriesItem/SubCategoriesItem";

const retrieveCampaign1 = async () => {
    const response = await axo.get(`${API_URL}section/one`);
    return response.data;
}

const retrieveCampaign1SubCategories = async () => {
    const response = await axo.get(`${API_URL}category/subcategory/40`);
    return response.data;
}

export default function Campaign1() {
    const {data: Campaign1Product} = useQuery({
        queryKey: ["Campaign1Product"],
        queryFn: retrieveCampaign1
    });
    const { data: Campaign1SubCategories } = useQuery({
        queryKey: ["Campaign1SubCategories"],
        queryFn: retrieveCampaign1SubCategories,
    });

    if (!Campaign1SubCategories) {
        return null;
    }

    return (
        <section className="relative top-0 left-0 right-0 py-5 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[32%_66.6%] gap-x-5 w-full">
                    <CampaignProduct campaign={Campaign1Product} />
                    <SubCategoriesItem subCategoryItem={Campaign1SubCategories} />
                </div>
            </div>
        </section>
    );
}
