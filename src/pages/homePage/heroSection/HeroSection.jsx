import { useQuery } from "@tanstack/react-query";
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL, IMAGE_URL } from "../../../assets/api/Api";
import axo from "../../../assets/axios/Axios";
import { AllCategorie } from "../../../context/CategoriesContext";
import HeroMainSlider from "./HeroMainSlider";

const retrieveAllBanners = async () => {
    const response = await axo.get(`${API_URL}banners`);
    console.log("topBannerData", response)
    return response.data;
}



export default function HeroSection() {

    const [ID, setID] = useState(null);
    const categories = useContext(AllCategorie);

    const { data: AllBanners } = useQuery({
        queryKey: ["AllBanners"],
        queryFn: retrieveAllBanners,
    });


    console.log("AllBanners", AllBanners)

    return (
        <section className="relative top-0 left-0 right-0 py-2.5 w-full" style={{zIndex:1}}>
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="grid lg:hidden grid-cols-1 w-full">
                    <div className="block min-h-[180px] max-h-[180px] h-[180px]">
                        <HeroMainSlider />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4" style={{margin:"20px 0px", zIndex:1}} >
                    <div className="col-span-2" style={{zIndex:-1}}  >
                        <HeroMainSlider />
                    </div>
                    <div>
                        <img 
                            style={{display:'flex', flex:1, margin:"0px 0px 15px" , objectFit:'cover'}} 
                            src={IMAGE_URL + (AllBanners || [])?.find(ele => ele?.banner_position == "slider_banner_one")?.image} 
                        />

                        <img 
                            style={{display:'flex', flex:1, margin:"15px 0px 0px", objectFit:'cover'}} 
                            src={IMAGE_URL + (AllBanners || [])?.find(ele => ele?.banner_position == "slider_banner_two")?.image} 

                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
