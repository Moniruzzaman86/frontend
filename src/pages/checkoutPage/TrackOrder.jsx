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
import { Link } from "react-router-dom";
import axo from "../../assets/axios/Axios";
import { API_URL } from "../../assets/api/Api";
import { toast } from "react-toastify";
import { FaRecycle, FaSearch } from "react-icons/fa";

import OrderStep1 from "./../../../public/images/delowar/order-step-1.webp";
import OrderStep2 from "./../../../public/images/delowar/order-step-2.webp";
import OrderStep3 from "./../../../public/images/delowar/order-step-3.webp";
import OrderStep4 from "./../../../public/images/delowar/order-step-4.webp";

export default function TrackOrderTrackOrder() {
    const [step, setStep] = useState("login");
    const [loginStep, setLoginStep] = useState(1);
    const [adressesStep, setAddressesStep] = useState(1);
    const [orderSummaryStep, setOrderSummaryStep] = useState(1);
    const { TbCurrencyTaka } = ReactIcons;

    const { user } = useAuthContext();

    const [invoice, setinvoice] = useState("");

    const [order_status, Setorder_status] = useState("")
    const [loading, Setloading] = useState(false)

    // useEffect(() => {

    //     LoadOrder()
        
    // }, [])

    const LoadOrder = async () => {

        

        if(!invoice){
            toast.error("Order ID is required")
            return
        }

        Setorder_status("")
        Setloading(true)

        console.log("user", user)
        try {
            const response = await axo.get( API_URL + "order/track?invoice_no="+invoice, {
                headers: {
                    'Authorization': `Bearer ${user?.token}`
                }
            });
            console.log("response", response)
            if(response.data){
                if(response?.data?.success === false){
                    toast.error(response?.data?.message)
                }else{
                    Setorder_status(response?.data)
                }
            }
        } catch (error) {
            console.error("Error loading data:", error);
        }

        Setloading(false)

    }


    const AllStatuses = [
        { label:'Pending', status: "pending", image: OrderStep1 },
        { label:'Confirmed', status: "confirmed", image: OrderStep2 },
        { label:'Processing', status: "processing", image: OrderStep3 },
        { label:'Delivered', status: "delivered", image: OrderStep4 },
    ]   

    const orderStatusIndex = AllStatuses.findIndex(ele => ele.status == order_status)

    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    
                    <div>
                    
                        <h1 style={{fontSize:20, fontWeight:'bold', color:'#000'}} >Check Your Order Status</h1>

                        <h2 style={{fontSize:16, color:'#999'}}>Check to see the latest status of your order (e.g. received status, shipping status etc.)</h2>

                    </div>

                    <div className="mt-10" >
                    
                        <h1 style={{fontSize:20, fontWeight:'bold', color:'#000', marginBottom:10}} >Order ID</h1>

                        <div className="flex flex-row" >

                            <input 
                                placeholder="Enter Order ID"
                                style={{
                                    backgroundColor:'#ddd',
                                    outline:"none",
                                    color:"#000",
                                    height:40,
                                    padding:"0px 10px",
                                    borderRadius:5,
                                    marginRight:10,
                                }}
                                onChange={e => setinvoice(e.target.value)}
                            />

                            <div 
                                style={{
                                    height:40,
                                    width:40,
                                    background:'#ff0000',
                                    color:'#fff',
                                    display:'flex',
                                    alignItems:'center',
                                    justifyContent:'center',
                                    borderRadius:5,
                                    cursor:'pointer'
                                }}
                                onClick={LoadOrder}
                            >
                                <FaSearch />
                            </div>

                        </div>

                    </div>

                    {loading &&
                        <div className="mt-10 flex flex-row justify-center" >
                            <h1>LOADING...</h1>
                        </div>
                    }

                    <div className="mt-10 flex flex-row justify-between" >
                    
                        {AllStatuses?.map((ele, index) => 
                            <div 
                                className="flex flex-1 flex-col items-center" 
                                style={{
                                    overflow:'hidden',
                                    opacity: orderStatusIndex >= index ? 1 : 0.2
                                }} 
                            >
                                <img src={ele?.image} alt="status" style={{width:100, height:100}} />

                                <div
                                    style={{
                                        height:40,
                                        width:40,
                                        background:'#ddd',
                                        border: orderStatusIndex >= index ? "10px solid #ff0000" : "10px solid rgba(255, 0, 0, 0.2)",
                                        borderRadius:30,
                                        position:'relative',
                                    }}
                                >
                                    {index !== 3 &&
                                        <div 
                                            style={{
                                                height:10,
                                                width:1000,
                                                background:'#ddd',
                                                position:'absolute',
                                                top:5,
                                                left:5,
                                            }}
                                        />
                                    }
                                    {index !== 0 &&
                                        <div 
                                            style={{
                                                height:10,
                                                width:1000,
                                                background:'#ddd',
                                                position:'absolute',
                                                top:5,
                                                right:5,
                                            }}
                                        />
                                    }
                                </div>

                                <h1 style={{fontSize:16, fontWeight:'bold', marginTop:10, color:'#999'}} >{ele?.label}</h1>
                            </div>
                        )}

                    </div>
                    
                </div>
            </div>
        </section>
    );
}