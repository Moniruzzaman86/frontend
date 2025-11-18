import React from "react";
import { Link } from "react-router-dom";
import { TbCurrencyTaka } from "react-icons/tb";
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";
import { RiDeleteBin5Line } from "react-icons/ri";
import { BsCartX } from "react-icons/bs";
import { IMAGE_URL } from "../../assets/api/Api";
import secure from "/images/secure.png";
import { useCart } from "../../context/CartContext";

export default function CartItem() {
    const { removeItem, updateItemQuantity, calculateTotal, cart, totalItems } = useCart();

    const handleRemoveFromCart = (index) => {
        removeItem(index);
    };

    const handleUpdateQuantity = (index, quantity) => {
        updateItemQuantity(index, quantity);
    };

    return (
        <div className="flex flex-col flex-wrap w-full py-5">
            {totalItems > 0 ? (
                <>
                    <div className="flex flex-row flex-wrap justify-between items-center w-full">
                        <h4 className="text-red-500 text-base lg:text-xl font-semibold uppercase">My Cart ({totalItems} items)</h4>
                    </div>
                    <div className="float-left mt-5 w-full">
                        <div className="float-left w-full lg:w-[67%] py-5 rounded bg-white">
                            <div className="flex flex-col flex-wrap pb-2 lg:pb-2.5 w-full border-b-2 border-gray-300">
                                <h4 className="text-base lg:text-xl font-semibold capitalize">Cart Items</h4>
                            </div>
                            {cart.map((product, index) => (
                                <div className="flex flex-row flex-wrap justify-between items-center pt-2.5 lg:pt-5 pb-3.5 border-b border-gray-300 w-full" key={product.id}>

                                    <div className="flex flex-row flex-wrap py-2.5 gap-x-2.5 sm:gap-x-4 lg:gap-x-6 w-full md:w-[82%] lg:w-[78%] xl:w-[83%] 2xl:w-[84%] 3xl:w-[86%]">
                                        <Link className="flex flex-col justify-center items-center p-2.5 border border-red-500 rounded w-[42%] sm:w-[35%] md:w-[22%] xl:w-[20%]" to={`/product/${product.product_slug}`}>
                                            <img className="w-full h-16 sm:h-24 md:h-28 object-cover" src={`${IMAGE_URL}${product.product_image}`} alt="" />
                                        </Link>
                                        <div className="flex flex-col flex-wrap gap-y-2 lg:gap-y-2.5 w-[54%] sm:w-[60%]">
                                            <h3 className="text-base lg:text-lg font-medium tracking-normal leading-normal line-clamp-2">
                                                <Link to={`/product/${product.product_slug}`}>{product.product_name}</Link>
                                            </h3>

                                            {product?.product_variation?.price ?
                                            <div className="flex flex-row flex-wrap items-center gap-x-1.5 lg:gap-x-2.5">
                                                <span className="flex flex-row flex-wrap items-center text-sm lg:text-lg font-bold lg:font-medium">
                                                    <TbCurrencyTaka className="text-lg lg:text-xl" />
                                                    {product?.product_variation?.price}
                                                </span>
                                            </div>
                                            :
                                            <div className="flex flex-row flex-wrap items-center gap-x-1.5 lg:gap-x-2.5">
                                                <del className="flex flex-row flex-wrap items-center text-xs font-bold lg:font-medium">
                                                    <TbCurrencyTaka className="text-lg" />
                                                    {product.product_price}
                                                </del>
                                                <span className="flex flex-row flex-wrap items-center text-sm lg:text-lg font-bold lg:font-medium">
                                                    <TbCurrencyTaka className="text-lg lg:text-xl" />
                                                    {product.final_price}
                                                </span>
                                            </div>
                                            }

                                            <div className="flex flex-row flex-wrap items-center gap-x-3.5">
                                                <button className="bg-black text-white p-2 hover:bg-black transition-all duration-500" type="button" onClick={() => handleUpdateQuantity(index, product.quantity - 1)}>
                                                    <FiMinus className="text-base" />
                                                </button>
                                                <span className="text-lg font-medium tracking-normal leading-normal border border-red-500 px-3 py-0.5">{product.quantity}</span>
                                                <button className="bg-red-500 text-white p-2 hover:bg-black transition-all duration-500" type="button" onClick={() => handleUpdateQuantity(index, product.quantity + 1)}>
                                                    <FaPlus className="text-base" />
                                                </button>
                                            </div>

                                        </div>
                                    </div>

                                    <div className="flex flex-col flex-wrap">
                                        <button className="text-red-500 flex flex-row flex-wrap items-center gap-x-2.5 border border-red-500 py-2 px-3.5 sm:px-5 hover:text-white hover:bg-red-500 transition-all duration-500" type="button" onClick={() => handleRemoveFromCart(index)}>
                                            <span className="text-sm lg:text-base font-medium tracking-normal leading-normal">Remove</span>
                                            <RiDeleteBin5Line className="text-base lg:text-lg" />
                                        </button>
                                    </div>

                                </div>
                            ))}
                        </div>
                        <div className="float-left w-full mt-5 lg:mt-0 lg:w-[30%] lg:ml-[44px]">
                            <div className="flex flex-col py-5 lg:py-8 px-2.5 bg-white rounded flex-wrap w-full">
                                <div className="flex flex-col flex-wrap gap-y-2 lg:gap-y-2.5 w-full pb-5 border-b border-gray-300">
                                    <h4 className="text-lg lg:text-xl font-medium tracking-normal leading-normal">Summary</h4>
                                    <div className="flex flex-row flex-wrap items-center justify-between">
                                        <span className="text-sm lg:text-base font-medium tracking-normal leading-normal">Price ({totalItems} items)</span>
                                        <span className="flex flex-row flex-wrap items-center text-base xl:text-lg font-medium tracking-normal leading-normal"><TbCurrencyTaka className="text-2xl xl:text-3xl font-bold" />{new Intl.NumberFormat("en-BN").format(calculateTotal())}</span>
                                    </div>


                                </div>
                                <div className="grid grid-cols-2 mt-5 xl:mt-8 pb-2.5 w-full">
                                    <Link className="text-center flex flex-row flex-wrap justify-center items-center border border-red-500 text-sm xl:text-base font-normal tracking-normal leading-normal uppercase hover:bg-red-500 hover:text-white transition-all duration-500" to={"/"}>cont. shopping</Link>
                                    <Link className="flex flex-row flex-wrap justify-center items-center text-sm xl:text-base font-medium tracking-normal leading-normal uppercase py-3 bg-red-500 text-white hover:bg-black transition-all duration-500" to={"/checkout"}>place order</Link>
                                </div>
                            </div>
                            <div className="flex flex-row flex-wrap justify-between items-center mt-5 lg:mt-8 w-full">
                                <div className="flex flex-col flex-wrap justify-center items-center w-[19%]">
                                    <img className="w-8" src={secure} alt="secure" loading="lazy" decoding="async" />
                                </div>
                                <div className="flex flex-col flex-wrap w-[81%]">
                                    <p className="text-sm font-normal tracking-normal leading-normal">Safe and Secure Payments. Easy returns. 100% Authentic products.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex flex-col flex-wrap justify-center items-center py-32 gap-y-5 w-full">
                    <BsCartX className="text-4xl" />
                    <span className="text-base font-medium tracking-normal leading-normal">Your cart is empty!</span>
                </div>
            )}
        </div>
    );
}
