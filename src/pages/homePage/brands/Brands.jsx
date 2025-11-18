import React from "react";
import { Link } from "react-router-dom";
import brandImg1 from "/images/brands/brand1.png";
import brandImg2 from "/images/brands/brand2.png";
import brandImg3 from "/images/brands/brand3.png";
import brandImg4 from "/images/brands/brand4.png";
import BrandsList from "./BrandsList";

export default function Brands() {
    return (
        <section className="block w-full py-5 lg:py-16">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap gap-5 xl:gap-10 w-full">
                    <div className="flex flex-col flex-wrap justify-center items-center w-full">
                        <h2 className="text-center text-lg lg:text-4xl font-bold font-inter">Explore from Premium Brands</h2>
                    </div>
                    <div className="grid grid-cols-4 lg:grid-cols-8 justify-between items-center gap-3.5 xl:gap-5 w-full lg:py-5">
                        <BrandsList brandImg={brandImg1} />
                        <BrandsList brandImg={brandImg2} />
                        <BrandsList brandImg={brandImg3} />
                        <BrandsList brandImg={brandImg4} />
                        <BrandsList brandImg={brandImg1} />
                        <BrandsList brandImg={brandImg2} />
                        <BrandsList brandImg={brandImg3} />
                        <BrandsList brandImg={brandImg4} />
                    </div>
                </div>
            </div>
        </section>
    );
}