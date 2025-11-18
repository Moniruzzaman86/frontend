import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";
import { useCart } from "../../context/CartContext";

export default function ProductDetails({ productInfo, currentPrice, oldPrice, currentStock, colorVariants, handleColorVariantClick, countryVariants, handleCountryVariantClick, regionVariants, handleRegionVariantClick, storageVariants, handleStorageVariantClick, handleEmi }) {
    const { BsBank, BiChevronRight, PiShoppingCartSimpleBold, BiCartDownload, HiArrowRightOnRectangle, TbCurrencyTaka } = ReactIcons;

    const { addItem } = useCart();
    const [addTOCart, setAddTOCart] = useState(false);
    const [productCount, setProductCount] = useState(1);
    const [selectedPaymentOption, setSelectedPaymentOption] = useState(0);

    const handleOptionChange = (optionValue) => {
        setSelectedPaymentOption(optionValue);
    };

    const decreaseCount = () => {
        if (productCount > 1) {
            setProductCount(productCount - 1);
        }
    };

    const increaseCount = () => {
        setProductCount(productCount + 1);
    };

    const handleAddToCart = (productInfo) => {
        addItem({ ...productInfo, quantity: productCount });
        setAddTOCart(!addTOCart);
    };


    return (
        <div className="flex flex-col flex-wrap gap-y-2.5 w-full">

            <div className="flex flex-col flex-wrap w-full">
                <Link className="text-white text-base font-medium py-2 bg-red-500 text-center rounded w-[12%]" to={`/shop/${productInfo && productInfo.brand.brand_slug}`}>
                    {productInfo && productInfo.brand.brand_name}
                </Link>
            </div>

            <div className="flex flex-col flex-wrap w-full">
                <h2 className="text-lg font-bold">{productInfo && productInfo.product_name}</h2>
            </div>

            <div className="flex flex-col flex-wrap w-full gap-y-2.5">
                <div className="flex flex-row flex-wrap items-center gap-x-5 w-full">

                    <div className="flex flex-row flex-wrap items-center gap-x-1.5 px-3 py-2.5 rounded bg-gray-200">
                        <span className="text-base font-medium">Cash Discount Price</span>
                        <b>{currentPrice}</b>
                    </div>

                    <div className="flex flex-row flex-wrap items-center gap-x-1.5 px-3 py-2.5 rounded bg-gray-200">
                        <span>Regular Price</span>
                        <b>{oldPrice}</b>
                    </div>

                    <div className="flex flex-row flex-wrap px-3 py-2.5 rounded bg-gray-200">
                        <span></span>
                        <b>{`${currentStock > 0 ? "In Stock" : "Stock Out"}`}</b>
                    </div>

                </div>

                <div className="flex flex-row flex-wrap items-center gap-x-5 w-full">
                    <div className="flex flex-row flex-wrap items-center gap-x-1.5 px-3 py-2.5 rounded bg-gray-200">
                        <span className="text-base font-medium">Earn</span>
                        <b>{productInfo && productInfo.earn_points}</b>
                        <span className="text-base font-medium">points</span>
                    </div>
                    <div className="flex flex-row flex-wrap items-center gap-x-1.5 px-3 py-2.5 rounded bg-gray-200">
                        <BsBank className="text-base" />
                        <span className="text-base font-normal">EMI Available</span>
                        <span className="flex flex-row flex-wrap items-center cursor-pointer" onClick={handleEmi}>
                            <b className="text-base font-bold">View Plans</b>
                            <BiChevronRight className="text-xl" />
                        </span>
                    </div>
                    <div className="flex flex-row flex-wrap items-center gap-x-1.5 px-3 py-2.5 rounded bg-gray-200">
                        <span className="text-base font-medium">Exchange</span>
                        <Link to="/" className="text-base font-medium text-yellow-500">View Points</Link>
                    </div>
                </div>
            </div>

            <form className="flex flex-col flex-wrap w-full gap-y-2.5">

                {colorVariants && colorVariants.length > 0 &&
                    <div className="flex flex-row flex-wrap items-center gap-x-5 w-full">
                        <label htmlFor="colorSelect" className="text-base font-bold">Color :</label>
                        <div className="flex flex-row flex-wrap gap-x-4">
                            {colorVariants && colorVariants.map((variant, index) => (
                                <input
                                    type="radio"
                                    className="w-[30px] h-[30px] rounded cursor-pointer inline-block ring-2 transition-all duration-500"
                                    style={{ backgroundColor: variant.product_option_name }}
                                    key={variant.id}
                                    onClick={() => handleColorVariantClick(variant.variants_image, variant.product_option_price, variant.product_option_stock)}
                                    name="color"
                                    checked={index === 0}
                                />
                            ))}
                        </div>
                    </div>
                }

                {countryVariants && countryVariants.length > 0 &&
                    <div className="flex flex-row flex-wrap items-center gap-x-5 w-full">
                        <label htmlFor="countrySelect" className="text-base font-bold">Country :</label>
                        <div className="flex flex-row flex-wrap gap-x-4">
                            {countryVariants && countryVariants.map(variant => (
                                <input
                                    type="button"
                                    className="text-base font-bold px-5 py-2.5 bg-[#F7F8FA] rounded cursor-pointer"
                                    key={variant.id}
                                    onClick={() => handleCountryVariantClick(variant.product_option_price, variant.product_option_stock)}
                                    value={variant.product_option_name}
                                />
                            ))}
                        </div>
                    </div>
                }

                {regionVariants && regionVariants.length > 0 &&
                    <div className="flex flex-row flex-wrap items-center gap-x-5 w-full">
                        <label htmlFor="regionSelect" className="text-base font-bold">Region :</label>
                        <div className="flex flex-row flex-wrap gap-x-4">
                            {regionVariants && regionVariants.map(variant => (
                                <input
                                    type="button"
                                    className="text-base font-bold px-5 py-2.5 bg-[#F7F8FA] rounded cursor-pointer"
                                    key={variant.id}
                                    onClick={() => handleRegionVariantClick(variant.product_option_price, variant.product_option_stock)}
                                    value={variant.product_option_name}
                                />
                            ))}
                        </div>
                    </div>
                }

                {storageVariants && storageVariants.length > 0 &&
                    <div className="flex flex-row flex-wrap items-center gap-x-5 w-full">
                        <label htmlFor="storageSelect" className="text-base font-bold">Storage :</label>
                        <div className="flex flex-row flex-wrap gap-x-4">
                            {storageVariants && storageVariants.map(variant => (
                                <input
                                    type="button"
                                    className="text-base font-bold px-5 py-2.5 bg-[#F7F8FA] rounded cursor-pointer"
                                    key={variant.id}
                                    onClick={() => handleStorageVariantClick(variant.product_option_price, variant.product_option_stock)}
                                    value={variant.product_option_name}
                                />
                            ))}
                        </div>
                    </div>
                }

                <div className="flex flex-col flex-wrap w-full">
                    <span className="text-lg font-semibold">Payment Options</span>
                    <div className="flex flex-row flex-wrap gap-x-5 mt-4">
                        <div className={`flex flex-col flex-wrap border-2 ${selectedPaymentOption === 0 ? 'border-blue-600' : 'border-gray-300'} w-[300px] h-[100px]`}>
                            <label className="flex flex-row flex-wrap w-full h-full gap-x-2.5">
                                <span className="bg-gray-200/80 px-2.5 w-[13%] h-full flex justify-center items-center">
                                    <input className="w-6 h-6" type="radio" name="paymentOption" value={currentPrice} onChange={() => handleOptionChange(0)} checked={selectedPaymentOption === 0} />
                                </span>

                                <div className="flex flex-col flex-wrap w-[83.5%] h-full justify-center gap-y-1.5">
                                    <span className="flex flex-row flex-wrap items-center text-xl font-medium">{<TbCurrencyTaka className="text-2xl" />}{currentPrice}</span>
                                    <span className="text-sm font-medium text-black/80">Cash Discount Price</span>
                                    <span className="text-sm font-medium text-black/80">Online / Cash Payment</span>
                                </div>
                            </label>
                        </div>
                        <div className={`flex flex-col flex-wrap border-2 ${selectedPaymentOption === 1 ? 'border-blue-600' : 'border-gray-300'} w-[300px] h-[100px]`}>
                            <label className="flex flex-row flex-wrap w-full h-full gap-x-2.5">
                                <span className="bg-gray-200/80 px-2.5 w-[13%] h-full flex justify-center items-center">
                                    <input className="w-6 h-6" type="radio" name="paymentOption" value={(oldPrice / 12).toFixed(2)} onChange={() => handleOptionChange(1)} checked={selectedPaymentOption === 1} />
                                </span>
                                <div className="flex flex-col flex-wrap w-[83.5%] h-full justify-center gap-y-1.5">
                                    <span className="flex flex-row flex-wrap items-center text-xl font-medium">{<TbCurrencyTaka className="text-2xl" />}{(oldPrice / 12).toFixed(2)}</span>
                                    <span className="flex flex-row flex-wrap items-center text-sm font-medium text-black/80">Regular Price: {<TbCurrencyTaka />} {oldPrice}</span>
                                    <span className="text-sm font-medium text-black/80">0% EMI for up to 12 Months***</span>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

            </form>

            <div className="flex flex-col flex-wrap gap-y-3 w-full">
                <li className="text-lg font-bold list-disc">Pre-Book Amount - 10,000tk</li>
                <li className="text-lg font-bold list-disc">Clickmart 1 Year Warranty Support</li>
            </div>

            <div className="flex flex-row flex-wrap gap-5 w-full">
                <div className="flex flex-row flex-wrap items-center gap-x-3.5">
                    <div className="grid grid-cols-3 border border-red-500 rounded w-[150px]">
                        <button className="text-lg font-medium border border-red-500 h-full py-2 flex justify-center items-center" type="button" onClick={decreaseCount}>
                            <FiMinus className="text-base" />
                        </button>
                        <span className="text-lg font-medium border text-center border-red-500 h-full py-2">
                            {productCount}
                        </span>
                        <button className="text-lg font-medium border border-red-500 h-full py-2 flex justify-center items-center" type="button" onClick={increaseCount}>
                            <FaPlus className="text-base" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-row flex-wrap items-center gap-x-3.5 w-[50%]">
                    {addTOCart ? (
                        <span className="w-[49%] lg:w-[40%] bg-[#FEC104] rounded text-white text-sm lg:text-base font-medium ">
                            <Link
                                to={"/cart"}
                                className="flex flex-row flex-wrap justify-center items-center py-3.5 px-3 gap-x-1 text-xs lg:text-sm font-normal uppercase w-full text-center"
                            >
                                <PiShoppingCartSimpleBold className="text-xl font-bold" />
                                <span>Go to cart</span>
                            </Link>
                        </span>
                    ) : (
                        <span className="w-[49%] lg:w-[40%] bg-[#FEC104] rounded text-white text-sm lg:text-base font-medium ">
                            <button
                                onClick={() => handleAddToCart(productInfo)}
                                className="flex flex-row flex-wrap justify-center items-center py-3.5 px-3 gap-x-1 text-xs lg:text-sm font-normal uppercase w-full text-center"
                                type="button" >
                                <BiCartDownload className="text-xl font-bold" />
                                <span>Add to cart</span>
                            </button>
                        </span>
                    )}

                    <Link className={"flex flex-row flex-wrap justify-center items-center gap-1 text-white bg-[#FE5721] text-xs lg:text-sm font-normal uppercase py-3.5 px-3 w-[45%] lg:w-[40%] rounded"} to={"/checkout"}>
                        <HiArrowRightOnRectangle className="text-xl font-bold" />
                        Buy now
                    </Link>
                </div>
            </div>

        </div>
    );
}
