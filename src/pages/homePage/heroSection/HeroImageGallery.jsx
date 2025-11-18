import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AllSliders } from "../../../context/SliderContext";
import { IMAGE_URL } from "../../../assets/api/Api";

export default function HeroImageGallery() {
    const sliders = useContext(AllSliders);
    return (
        <div className="grid grid-cols-3 gap-x-5 w-full">
            {sliders
                .filter((slider) => slider.name === "HeroImageGallery")
                .map((slider) => (
                    JSON.parse(slider.image).map((item, index) => (
                        <Link className="flex flex-col flex-wrap w-full h-[150px] overflow-hidden" key={index}>
                            <img className="w-full h-full rounded object-cover hover:scale-110 transition-all duration-1000" src={`${IMAGE_URL}${item}`} alt={item} loading="lazy" decoding="async" />
                        </Link>
                    ))
                ))}
        </div>
    );
}
