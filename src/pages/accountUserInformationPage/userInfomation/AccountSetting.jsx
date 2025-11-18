import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

export default function AccountSetting() {

    let location = useLocation()

    console.log("location", location)

    

    return (
        <div className='flex flex-col flex-wrap py-3.5 px-3.5 w-full bg-white border-b-2 border-gray-300'>
            <div className='flex flex-row flex-wrap items-center gap-2.5'>
                <FaUserCircle className="text-xl text-red-500" />
                <span className="text-sm font-bold">Account Settings</span>
            </div>
            <div className='flex flex-col flex-wrap gap-y-2.5 mt-5 w-full'>
                <h4>
                    <Link
                        className={`text-sm font-semibold ${location.pathname == "/account/user-information" ? "text-red-500" : "text-black/80"} hover:underline transition-all duration-300`}
                        to={'/account/user-information'}
                    >
                        Personal Infomation
                    </Link>
                </h4>
                <h4>
                    <Link
                        className={`text-sm font-semibold text-black/80 ${location.pathname == "/account/addresses" ? "text-red-500" : "text-black/80"} hover:text-red-500 hover:underline transition-all duration-300`}
                        to={'/account/addresses'}
                    >
                        Manage Adress
                    </Link>
                </h4>
            </div>
        </div>
    );
}