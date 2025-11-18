import React, { createContext } from "react";
import axo from "../assets/axios/Axios";
import { API_URL } from "../assets/api/Api";
import { useQuery } from "@tanstack/react-query";

const retrieveSliders = async () => {
    const response = await axo.get(`${API_URL}slider`);
    return response.data;
}

export const AllSliders = createContext(null);

export default function SliderProvider({ children }) {
    const { data: sliders } = useQuery({
        queryKey: ["sliders"],
        queryFn: retrieveSliders,
    });
    return (
        <AllSliders.Provider value={sliders || []}>
            {children}
        </AllSliders.Provider>
    );
}
