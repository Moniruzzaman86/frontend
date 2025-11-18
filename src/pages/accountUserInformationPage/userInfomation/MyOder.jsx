import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";

export default function MyOder() {

    let location = useLocation()

    console.log("location", location)

    return (
        <Link
            to={'/account/my-orders'}
        >
            <div className='flex flex-col flex-wrap py-3.5 px-3.5 w-full bg-white border-t-2 border-gray-300 border-b-2 border-gray-300'>
                <div className='flex flex-row flex-wrap items-center gap-2.5'>
                    <FaCartShopping className="text-xl text-red-500" />
                    <span className={`text-sm font-bold ${location.pathname == "/account/my-orders" ? "text-red-500" : "text-black/80"}`} >My Orders</span>
                </div>
            </div>
        </Link>
        // <div className='flex flex-row flex-wrap items-center gap-2.5 w-full py-3.5 px-3.5 mt-2.5 bg-white border-b-2 border-gray-300 text-black/80'>
        //     <input className="w-[18px] h-[18px]" type='radio' name='' id='' />
        //     <span className={`text-sm font-bold ${location.pathname == "/account/my-orders" ? "text-red-500" : "text-black/80"}`} >My Order</span>
        // </div>
        // <h4>
        // <Link
        //         className={`text-sm font-semibold ${location.pathname == "/account/user-information" ? "text-red-500" : "text-black/80"} hover:underline transition-all duration-300`}
        //         to={'/account/user-information'}
        //     >
        //         Personal Infomation
        //     </Link>
        // </h4>
    );
}