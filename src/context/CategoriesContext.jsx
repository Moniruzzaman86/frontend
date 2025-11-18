import React, { createContext } from "react";
import axo from './../assets/axios/Axios';
import { API_URL } from "../assets/api/Api";
import { useQuery } from "@tanstack/react-query";

const retrieveCategorie = async () => {
    const response = await axo.get(`${API_URL}category-tree`);
    return response.data;
}

export const AllCategorie = createContext(null);

export default function CategoriesProvider({ children }) {
    const { data: categories } = useQuery({
        queryKey: ["categories"],
        queryFn: retrieveCategorie,
    });
    return ( 
        <AllCategorie.Provider value={categories || []}>
            {children}
        </AllCategorie.Provider>
    );
}
