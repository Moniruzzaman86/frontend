import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { ReactIcons } from './../../assets/lib/ReactIcons';
import { GoPlus } from "react-icons/go";
import CheckOutAddress from "../../components/auth/CheckOutAddress";
import LoginStep from "./LoginStep";
import { useAuthContext } from "../../context/AuthContext";
import OrderSummary from "./OrderSummary";
import { useCart } from "../../context/CartContext";
import { FaWallet } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import axo from "../../assets/axios/Axios";
import { API_URL } from "../../assets/api/Api";
import { toast } from "react-toastify";

export default function CheckoutPage() {
    const [step, setStep] = useState("login");
    const [loginStep, setLoginStep] = useState(1);
    const [adressesStep, setAddressesStep] = useState(1);
    const [orderSummaryStep, setOrderSummaryStep] = useState(1);
    const { TbCurrencyTaka } = ReactIcons;
    const { removeItem, calculateTotal, cart, totalItems, clearCart } = useCart();

    const { user } = useAuthContext();


    const [selectedAddress, SetselectedAddress] = useState({})
    const [addresses, Setaddresses] = useState(null)
    const [shippingArea, SetshippingArea] = useState("")
    const [shippingInfos, SetshippingInfos] = useState([])
    const [submitting, Setsubmitting] = useState(false)

    useEffect(() => {

        if (user) {
            LoadAddress()
            LoadInfos()
        } else {
            setStep("login")
            setLoginStep(1)
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.token])

    const addingAddress = step === "adresses" && (adressesStep === 2 || addresses?.length === 0)

    const LoadAddress = async () => {

        try {
            const response = await axo.get( API_URL + "customer/address/list", {
                headers: {
                    'Authorization': `Bearer ${user?.token}`
                }
            });
            const list = Array.isArray(response.data) ? response.data : []
            Setaddresses(list);
            // The newest address is the one just added
            SetselectedAddress(list.reduce((newest, item) => (item.id > (newest.id || 0) ? item : newest), {}))
        } catch (error) {
            Setaddresses([]);
            console.error("Error fetching addresses:", error);
        }
    }

    const LoadInfos = async () => {

        try {
            const response = await axo.get( API_URL + "get-infos", {
                headers: {
                    'Authorization': `Bearer ${user?.token}`
                }
            });
            console.log("user", response.data)
            if(response.data?.length > 0){
                SetshippingInfos(response.data);
            }
        } catch (error) {
            console.error("Error fetching infos:", error);
        }
    }

    const OnAddNewAddress = (address) => {
        setAddressesStep(1)
        LoadAddress()
    }

    const navigate = useNavigate()


    const ConfirmOrder = async () => {

        if(!selectedAddress?.id){
            toast.error("Please add a delivery address first")
            setAddressesStep(1)
            setStep("adresses")
            return
        }

        if(!shippingArea){
            toast.error("Please select shipping area")
            return
        }

        const { name, address, city, state, zip_code, phone } = selectedAddress
        const payload = {
            name, address, city, state, zip_code,
            mobile: phone,
            email: user?.user_email,
            country: "Bangladesh",
            shipping_area: shippingArea,
            payment_method: "cash",
            products: cart.map(ele => ({
                product_id : ele?.id,
                quantity: ele?.quantity,
                product_variation_id: ele?.product_variation?.id
            })),
        }

        Setsubmitting(true)

        try{

            const res = await axo.post(API_URL + 'order/store', payload, {
                headers: {
                    'Authorization': `Bearer ${user?.token}`
                }
            })

            if(res?.data?.order){
                toast.success("Order placed successfully")
                clearCart()
                navigate("/account/my-orders")
            }else{
                toast.error(res?.data?.message)
            }

        }catch(error){
            const errors = error.response?.data?.errors || {}
            // Something in the cart is no longer sold: take it out and say which
            const gone = [...new Set(Object.keys(errors).filter(key => key.startsWith("products.")).map(key => Number(key.split(".")[1])))]
            if(gone.length > 0){
                toast.error(`No longer available, so removed from your cart: ${gone.map(index => cart[index]?.product_name).join(", ")}`)
                gone.sort((a, b) => b - a).forEach(index => removeItem(index))
                setOrderSummaryStep(1)
                setStep("cartItems")
            }else if(error.response?.status !== 401){
                toast.error(Object.values(errors)[0]?.[0] || (error.response ? "The order could not be placed. Please try again." : "The shop's server did not answer. Wait a minute and try again."))
            }
        }

        Setsubmitting(false)

    }

    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <div className="block w-full mt-5">
                        <div className="float-left w-full lg:w-[67%] rounded">
                            <div className="flex flex-col flex-wrap w-full py-5 bg-[#F7F7F7] border-b-2 border-gray-300">
                                <span className="text-xl font-bold pl-5">Checkout Details</span>
                            </div>
                            <div className="flex flex-col flex-wrap w-full mt-5">
                                {/* Loginstep */}
                                <div className="flex flex-col flex-wrap w-full">
                                    <LoginStep loginStep={loginStep} setLoginStep={setLoginStep} user={user} step={step} setStep={setStep} />
                                </div>
                                {/* Addresses step 1 */}
                                <div className="flex flex-col flex-wrap w-full">
                                    <div className="flex flex-row flex-wrap items-center gap-2.5 w-full text-white bg-black py-4 px-5 cursor-pointer">
                                        <span className="text-base font-semibold">2</span>
                                        <span className="text-sm font-semibold">DELIVERY ADDRESS</span>
                                    </div>
                                    {step === "adresses" && <>
                                        {!addingAddress &&

                                            <div>
                                                <div className="flex flex-row flex-wrap py-5 px-5 w-full bg-[#F7F7F7]">

                                                    {addresses?.map(ele =>
                                                        <div
                                                            key={ele.id}
                                                            style={{borderRadius:10, border:`2px solid ${selectedAddress?.id == ele?.id ? "#ff0000" : "#ddd"}`, padding:15, maxWidth:300, marginRight:10, cursor:'pointer'}} 
                                                            onClick={() => SetselectedAddress(ele)}
                                                        >
                                                            <h1 style={{marginBottom:10}} ><b>{ele?.address_type}</b> {selectedAddress?.id == ele?.id && <span style={{background:'#ff0000', padding:"3px 10px", color:'#fff', fontSize:10, borderRadius:20}} >Selected</span>}</h1>
                                                            <h1>{ele?.name} <b>({ele?.address_type})</b></h1>
                                                            <h1>{ele?.phone}</h1>
                                                            <h1>{ele?.address}, {ele?.city} - {ele?.zip_code}, {ele?.state}</h1>
                                                        </div>
                                                    )}

                                                    <button type="button" onClick={() => setAddressesStep(2)} className="flex flex-row flex-wrap items-center gap-x-0.5 text-red-500 hover:underline">
                                                        <span>
                                                            <GoPlus className="text-lg" />
                                                        </span>
                                                        <span className="text-sm font-semibold">Add New Address</span>
                                                    </button>
                                                </div>

                                                <button 
                                                    className="px-5 py-2.5 bg-red-500 text-white ml-10 my-5" type="button"
                                                    disabled={!selectedAddress?.id}
                                                    onClick={() => setStep("cartItems")}
                                                >Proceed</button>

                                            </div>
                                        }

                                    </>}
                                    {addingAddress && <div className="flex flex-row flex-wrap py-5 px-5 w-full bg-[#F7F7F7]">
                                        <CheckOutAddress 
                                            setAddressesStep={setAddressesStep} 
                                            setStep={setStep} 
                                            OnAddNewAddress={OnAddNewAddress}
                                        />
                                    </div>}
                                </div>
                                {/* Order Summary */}
                                <div className="flex flex-col flex-wrap w-full">
                                    <div className="flex flex-row flex-wrap items-center gap-2.5 w-full text-white bg-black py-4 px-5 cursor-pointer uppercase">
                                        <span className="text-base font-semibold">3</span>
                                        <span className="text-sm font-semibold">Order Summary</span>
                                    </div>
                                    <OrderSummary orderSummaryStep={orderSummaryStep} setOrderSummaryStep={setOrderSummaryStep} step={step} setStep={setStep} user={user} />
                                </div>
                                {/* Shipment Options */}
                                <div className="flex flex-col flex-wrap w-full">
                                    <div className="flex flex-row flex-wrap items-center gap-2.5 w-full text-white bg-black py-4 px-5 cursor-pointer uppercase">
                                        <span className="text-base font-semibold">4</span>
                                        <span className="text-sm font-semibold">Shipment Options</span>
                                    </div>
                                    {step === "shipmentOption" && <>
                                        <div className="flex flex-col flex-wrap w-full px-5 py-2.5 gap-y-2.5">
                                            <div onClick={() => SetshippingArea('delivery_charge_inside_dhaka')} className="flex flex-row flex-wrap items-center gap-x-2.5">
                                                <input type="checkbox" checked={shippingArea == 'delivery_charge_inside_dhaka' ? true : false} />
                                                <strong>Inside Dhaka City:</strong>
                                                <span className="flex flex-row flex-wrap items-center"><TbCurrencyTaka className="text-xl" /> {shippingInfos?.find(ele => ele?.name == 'delivery_charge_inside_dhaka')?.value}</span>
                                            </div>
                                            <div onClick={() => SetshippingArea('delivery_charge_outside_dhaka')} className="flex flex-row flex-wrap items-center gap-x-2.5">
                                                <input type="checkbox" checked={shippingArea == 'delivery_charge_outside_dhaka' ? true : false} />
                                                <strong>Outside Dhaka City:</strong>
                                                <span className="flex flex-row flex-wrap items-center"><TbCurrencyTaka className="text-xl" /> {shippingInfos?.find(ele => ele?.name == 'delivery_charge_outside_dhaka')?.value}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col flex-wrap w-full">
                                            <div className="flex flex-row flex-wrap justify-between items-center w-full pt-2.5 ps-5">
                                                <form action="">
                                                    {/* <div>
                                                        <input type="checkbox" />
                                                        <label className="text-base font-medium ml-2" htmlFor="">Normal Shipping Method</label>
                                                    </div> */}
                                                </form>
                                                <div>
                                                    <button 
                                                        onClick={ConfirmOrder} 
                                                        className="px-5 py-2.5 bg-red-500 text-white" 
                                                        type="button"
                                                        disabled={submitting}
                                                    >
                                                        {submitting ? "Loading..." : "Confirm Order"}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </>}
                                </div>
                            </div>
                        </div>
                        <div className="float-left w-full lg:mt-0 lg:w-[30%] lg:ml-[3%] bg-[#F7F7F7] border-b border-black/20">
                            <div className="flex flex-col flex-wrap w-full py-5 px-5 bg-[#F7F7F7] border-b-2 border-gray-300">
                                <span className="text-xl font-bold">Price Details</span>
                            </div>
                            <div className="flex flex-col flex-wrap w-full py-5 px-5">
                                <div className="flex flex-row flex-wrap justify-between items-center w-full">
                                    <span className="text-base font-medium">{`Price (${totalItems} items)`}</span>
                                    <span className="flex flex-row flex-wrap items-center text-base xl:text-lg font-medium tracking-normal leading-normal"><TbCurrencyTaka className="text-2xl xl:text-3xl font-bold" />{new Intl.NumberFormat("en-BN").format(calculateTotal())}</span>
                                </div>
                                {shippingArea &&
                                    <div className="flex flex-row flex-wrap justify-between items-center w-full">
                                        <span className="text-base font-medium">Delivery Charge (+) </span>
                                        <span className="flex flex-row flex-wrap items-center text-base xl:text-lg font-medium tracking-normal leading-normal"><TbCurrencyTaka className="text-2xl xl:text-3xl font-bold" />{shippingInfos?.find(ele => ele?.name == shippingArea)?.value}</span>
                                    </div>
                                }
                            </div>
                            <form className="flex flex-col flex-wrap w-full px-5 pb-5">
                                <label className="text-base font-medium" htmlFor="">Apply promo code</label>
                                <div className="flex flex-row flex-wrap justify-between items-center w-full mt-3.5">
                                    <input className="w-[90%] border border-black outline-none py-2.5 px-2.5 text-sm font-medium placeholder:text-sm placeholder:font-medium" type="text" placeholder="Enter Promocode" />
                                    <button className="bg-black w-[10%] py-[12.8px] flex flex-col flex-wrap justify-center items-center transition-all duration-300 hover:bg-red-500" type="button">
                                        <FaPlus className="text-white" />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}