import React from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../assets/api/Api";
import { ReactIcons } from './../../assets/lib/ReactIcons';

export default function CategorieORBrandPeoduct({ products }) {
    if (!products || !products.data) {
        return null;
    }

    if(products.data.length === 0) {
        return <p>No Product Available</p>
    }

    const { FaRegHeart, TbCurrencyTaka } = ReactIcons;

    return (
        <>
            {products.data.map((product) => (
                <div className="flex flex-col flex-wrap pt-2.5 pb-5 px-2.5 rounded w-full bg-white shadow-md hover:shadow-xl transition-all duration-1000" key={product.id}>
                    <div className="flex flex-col flex-wrap gap-y-2.5 lg:gap-y-5 w-full relative">
                        <span className={`absolute py-1.5 lg:py-2 px-1 lg:px-2 text-white text-xs tracking-[2px] bg-red-500 rounded text-center w-[60px] lg:w-[80px] top-[7px] lg:top-[18px] left-[-20px] lg:left-[-28px] uppercase rotate-90 z-40`}>
                            sale
                        </span>
                        <Link className="absolute top-[-5px] lg:top-0 right-[-5px] lg:right-0 z-50" to={"/"}>
                            <FaRegHeart className="text-3xl sm:text-2xl text-red-500" />
                        </Link>
                        <Link className="flex flex-col justify-center items-center w-[75%] h-48 sm:h-36 md:h-56 lg:h-56 mx-auto" to={`/product/${product.product_slug}`}>
                            <img className="w-full h-full rounded object-cover cursor-pointer" src={`${IMAGE_URL}${product.product_image}`} alt={product.product_name} />
                        </Link>
                        <div className="flex flex-col flex-wrap justify-center items-center gap-y-2 w-full">
                            {/* <h4 className="block pb-1.5">
                                <Link className="text-white bg-lightRed py-2 px-5 rounded text-base sm:text-sm md:text-base font-medium" to={`/shop/${product.brand.brand_slug}`}>{product.brand.brand_name}</Link>
                            </h4> */}
                            <h2 className="text-lg font-bold tracking-normal leading-normal line-clamp-1">
                                <Link to={`/product/${product.product_slug}`}>{product.product_name}</Link>
                            </h2>
                            <div className="flex flex-row flex-wrap items-center gap-x-3 text-lg font-bold">
                                <del className="flex flex-row flex-wrap items-center text-sm font-bold"><TbCurrencyTaka className="text-xl font-bold" />{product.product_price}</del>
                                <span className="flex flex-row flex-wrap items-center"><TbCurrencyTaka className="text-xl font-bold" />{product.final_price}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}
