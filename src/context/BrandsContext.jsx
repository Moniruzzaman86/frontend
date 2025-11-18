import React, { createContext } from "react";
import axo from "../assets/axios/Axios";
import { API_URL } from "../assets/api/Api";
import { useQuery } from "@tanstack/react-query";

const retrieveBrand = async () => {
    const response = await axo.get(`${API_URL}brands`);
    return response.data;
}

export const AllBrand = createContext(null);

export default function BrandProvider({ children }) {
    const { data: brands } = useQuery({
        queryKey: ["brands"],
        queryFn: retrieveBrand,
    })
    return (
        <AllBrand.Provider value={brands}>
            {children}
        </AllBrand.Provider>
    );
}
