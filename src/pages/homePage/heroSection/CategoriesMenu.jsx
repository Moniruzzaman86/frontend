import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ReactIcons } from "../../../assets/lib/ReactIcons";
import { AllCategorie } from "../../../context/CategoriesContext";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import { useQuery } from "@tanstack/react-query";

const retrieveSubCategories = async (ID) => {
    const response = await axo.get(`${API_URL}category/subcategory/${ID}`);
    return response.data;
}

export default function CategoriesMenu() {
    const [ID, setID] = useState(null);
    const categories = useContext(AllCategorie);
    const { FaBarsStaggered } = ReactIcons;

    const handleMouseID = (ID) => {
        setID(ID);
    }

    const { data:  subCategories } = useQuery({
        queryKey: ["subCategories", ID],
        queryFn: () => retrieveSubCategories(ID),
    });

    return (
        <div className="flex flex-col flex-wrap w-full">
            <div className="flex flex-col flex-wrap justify-center items-center py-2.5 rounded text-white bg-yellow-500 w-full">
                <div className="flex flex-row flex-wrap items-center justify-center gap-x-3.5 w-full">
                    <FaBarsStaggered className="text-2xl" />
                    <h4 className="text-lg font-medium">
                        All Categories 
                    </h4>
                </div>
            </div>
            <div className="flex flex-col flex-wrap px-2.5 p-2.5 w-full bg-slate-100 shadow-lg rounded-lg mt-[8px]">
                <ul className="flex flex-col flex-wrap gap-y-[15px] w-full menu">
                    {
                        categories.slice(0, 10).map((categorie) => (
                            <li className="relative w-full list-none" key={categorie.id}>
                                <Link
                                    className="block w-full text-sm font-medium tracking-normal leading-normal pb-0.5 border-b"
                                    to={`shop/${categorie.category_slug}`}
                                    onMouseOver={() => handleMouseID(categorie.id)}
                                >
                                    {categorie.category_name}
                                </Link>
                                <ul className="flex flex-col flex-wrap pb-2.5 px-2.5 w-[200px] rounded bg-gray-200 absolute top-0 right-[-10px] z-[999999]">
                                    {
                                        subCategories && subCategories.map((item) => (
                                            <li className={`flex flex-col flex-wrap gap-y-5 w-full ${item.length > 1 ? "border-b border-gray-300" : "border-none"}`} key={item.id}>
                                                <Link className="block w-full mt-2.5" to={"/"}>{item.subcategory_name}</Link>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    );
}
