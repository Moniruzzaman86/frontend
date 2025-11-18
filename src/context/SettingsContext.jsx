import React, { createContext } from "react";
import axo from "../assets/axios/Axios";
import { API_URL } from "../assets/api/Api";
import { useQuery } from "@tanstack/react-query";

const retrieveSettings = async () => {
    const response = await axo.get(`${API_URL}settings`);
    return response.data;
}

export const AllSettings = createContext(null);

export default function SettingsProvider({ children }) {
    const { data: settings } = useQuery({
        queryKey: ["settings"],
        queryFn: retrieveSettings,
    })
    return (
        <AllSettings.Provider value={settings?.data}>
            {children}
        </AllSettings.Provider>
    );
}
