import React, { useState } from "react";
import { IMAGE_URL } from "../../assets/api/Api";
import { Link } from "react-router-dom";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import ProductPopUp from "../productPopUp/ProductPopUp";

export default function DailyDealsNewArrival({ product }) {
    const [popUp, setPopUp] = useState(false);
    const [addCart, setAddCart] = useState(false);
    const { TbCurrencyTaka, PiShoppingCartSimpleBold, BiCartDownload, HiArrowRightOnRectangle, FiShoppingCart } = ReactIcons;
    if (!product) {
        return null;
    }
    const handlePopUp = () => {
        setPopUp(!popUp);
    }

    return (
        <React.Fragment>
            <div className="flex flex-col flex-wrap py-2.5 px-2.5 w-full h-full bg-white rounded shadow-sm hover:shadow-2xl transition-all duration-700">
                <div className="flex flex-col flex-wrap justify-between items-center gap-y-1.5 w-full h-full relative">
                    <span className={`absolute py-1.5 lg:py-2 px-1 lg:px-2 text-white text-xs tracking-[2px] bg-red-500 rounded text-center w-[60px] lg:w-[80px] top-[7px] lg:top-[18px] left-[-20px] lg:left-[-28px] uppercase rotate-90 z-40`}>sale!</span>
                    {product.product_image && <img
                        className="w-full h-[150px] sm:h-96 lg:h-56 rounded object-cover cursor-pointer"
                        src={`${IMAGE_URL}${product.product_image}`}
                        alt={product.product_name}
                        loading="lazy"
                        decoding="async"
                        onClick={handlePopUp}
                    />}
                    <div className="flex flex-col flex-wrap gap-y-1 lg:gap-y-2.5 w-full">
                        {product.category.category_name && <h4 className="flex w-full">
                            <Link
                                className="hidden lg:flex justify-center items-center text-xs lg:text-base font-medium tracking-normal leading-normal text-white bg-red-500 py-1.5 px-2 lg:w-[45%] rounded"
                                to={`shop/${product.category.category_slug}`}>{product.category.category_name}</Link>
                        </h4>}
                        {product.product_name && <h2 className="text-sm lg:text-lg font-bold tracking-normal leading-normal line-clamp-1">
                            <Link to={`/product/${product.product_slug}`}>{product.product_name}</Link>
                        </h2>}
                        {product.brand.brand_name && <h5 className="hidden lg:block text-base font-medium tracking-normal leading-normal">
                            <Link to={`shop/${product.brand.brand_slug}`}>{product.brand.brand_name}</Link>
                        </h5>}

                        <div className="flex flex-row flex-wrap justify-between items-center w-full">
                            <div className="flex flex-row flex-wrap items-center justify-between w-full gap-x-2.5 text-xs lg:text-base font-bold">
                                {product.product_price && <del className="text-[10px] lg:text-sm flex flex-row flex-wrap items-center">
                                    <TbCurrencyTaka
                                        className="text-base lg:text-xl font-bold"
                                    />
                                    {product.product_price}
                                </del>}
                                {product.final_price && <span className="flex flex-row flex-wrap items-center">
                                    <TbCurrencyTaka
                                        className="text-base lg:text-2xl font-bold"
                                    />
                                    {product.final_price}
                                </span>}
                            </div>
                            {product.product_percentage && (
                                <div
                                    className="hidden lg:block text-base font-medium tracking-normal leading-normal py-1 px-2 rounded border-2 border-red-500">
                                    <span>
                                        {product.product_percentage}
                                        % off
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="hidden lg:flex flex-row flex-wrap justify-between items-center w-full">
                            <div className="flex flex-row flex-wrap justify-center items-center text-white bg-[#FEC104] w-[48%] rounded">
                                {addCart ? (
                                    <Link
                                        className="flex flex-row flex-wrap items-center py-2.5 px-3 gap-x-1 text-xs font-normal uppercase"
                                        to={"/cart"}>
                                        <PiShoppingCartSimpleBold className="text-lg font-bold" />
                                        <span>Go To Cart</span>
                                    </Link>
                                ) : (
                                    <button
                                        onClick={() => setAddCart(!addCart)}
                                        className="flex flex-row flex-wrap items-center py-2.5 px-3 gap-x-1 text-xs font-normal uppercase"
                                        type="button">
                                        <BiCartDownload className="text-xl font-bold" />
                                        <span>Add to cart</span>
                                    </button>
                                )}
                            </div>
                            <Link
                                className="flex flex-row flex-wrap justify-center items-center gap-x-1 text-white bg-[#FE5721] text-xs font-normal uppercase py-2.5 px-3 w-[48%] rounded"
                                to="/checkout"
                            >
                                <HiArrowRightOnRectangle className="text-xl font-bold" />
                                Buy now
                            </Link>
                        </div>
                        <div className="flex flex-row flex-wrap justify-between items-center w-full lg:hidden">
                            {product.product_percentage && (
                                <div
                                    className="block text-xs font-medium tracking-normal leading-normal py-1 px-4 rounded border-2 border-red-500">
                                    <span>
                                        {product.product_percentage}
                                        % off
                                    </span>
                                </div>
                            )}
                            <div>
                                <button type="button">
                                    <FiShoppingCart className="text-xl" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {popUp && <ProductPopUp product={product} handlePopUp={handlePopUp} addCart={addCart} setAddCart={setAddCart} />}
        </React.Fragment>
    );
}
