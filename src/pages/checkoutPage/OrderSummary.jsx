import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { TbCurrencyTaka } from "react-icons/tb";
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";
import { RiDeleteBin5Line } from "react-icons/ri";
import { IMAGE_URL } from "../../assets/api/Api";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { toast } from "react-toastify";

export default function OrderSummary({ orderSummaryStep, setOrderSummaryStep, step, setStep, user }) {
    const { removeItem, updateItemQuantity, cart, totalItems } = useCart();

    const handleRemoveFromCart = (index) => {
        removeItem(index);
    };

    const handleUpdateQuantity = (index, quantity) => {
        updateItemQuantity(index, quantity);
    };

    return (
        <>
            {orderSummaryStep === 1 && <>
                {step === "cartItems" && <div>
                    {cart?.length == 0 && <div className="m-5 text-center" >No Product Added to Cart!</div>}
                    {cart.map((product, index) => (
                        <div className="flex flex-row flex-wrap justify-between items-center pt-2.5 lg:pt-0 pb-3.5 border-b border-gray-300 w-full" key={product.id}>
                            <div className="flex flex-row flex-wrap py-2.5 gap-x-2.5 sm:gap-x-4 lg:gap-x-6 w-full md:w-[82%] lg:w-[78%] xl:w-[83%] 2xl:w-[84%] 3xl:w-[86%]">
                                <Link className="flex flex-col justify-center items-center p-2.5 border border-red-500 rounded w-[42%] sm:w-[35%] md:w-[22%] xl:w-[14%] xl:h-[120px]" to={`/product/${product.product_slug}`}>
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
                                        <button className="w-[35px] h-[35px] flex justify-center items-center text-center bg-black text-white hover:bg-black transition-all duration-500" type="button" onClick={() => handleUpdateQuantity(index, product.quantity - 1)}>
                                            <FiMinus className="text-base" />
                                        </button>
                                        <span className="w-[35px] h-[35px] flex justify-center items-center text-center text-lg font-medium tracking-normal leading-normal border border-red-500 ">{product.quantity}</span>
                                        <button className="w-[35px] h-[35px] flex justify-center items-center text-center bg-red-500 text-white hover:bg-black transition-all duration-500" type="button" onClick={() => handleUpdateQuantity(index, product.quantity + 1)}>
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
                    <div className="flex flex-row flex-wrap justify-between items-center w-full pt-5 mb-5">
                        <div className="flex flex-col flex-wrap space-y-1.5">
                            <p className="text-base font-normal">Order Confirmation email will be send to</p>
                            <span className="text-base font-medium">{user.user_email}</span>
                        </div>

                        <div className="flex flex-row flex-wrap gap-x-5">
                            <Link to={"/"} className="border border-red-500 px-2.5 py-2 uppercase text-base font-medium hover:bg-red-500 hover:text-white transition-all duration-500" type="button">continue shoping</Link>
                            <button className="bg-red-500 text-white text-base font-medium px-5 py-2 uppercase" type="button" onClick={() => {

                                if(cart?.length == 0) {
                                    toast.error("Cart Empty! Please add some product")
                                    return null
                                }
                                setOrderSummaryStep(2);
                                setStep("shipmentOption")
                            }}>Proceed</button>
                        </div>
                    </div>
                </div>}
            </>}
            {orderSummaryStep === 2 && <>
                <div className="flex flex-row flex-wrap justify-between items-center w-full py-5 px-5">
                    <div className="flex flex-row flex-wrap items-center gap-x-2.5">
                        <span>
                            <IoCheckmarkCircleOutline className="text-3xl text-green-400" />
                        </span>
                        <div>
                            {cart.map((product) => (
                                <div key={product.id}>
                                    <h4 className="text-base font-medium">{product.product_name}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <button className="border border-red-500 text-red-500 px-3.5 py-1 text-base font-medium" type="button" onClick={() => setOrderSummaryStep(1)}>Change</button>
                    </div>
                </div>
            </>}
        </>

    );
}
