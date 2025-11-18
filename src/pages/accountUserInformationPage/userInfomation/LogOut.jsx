import React from "react";
import { Link } from "react-router-dom";
import { IoIosLogOut } from 'react-icons/io'
import { useAuthContext } from "../../../context/AuthContext";

export default function LogOut() {
    const { logout } = useAuthContext();
    return (
        <div className='flex flex-row flex-wrap gap-2.5 py-3.5 px-3.5 w-full'>
            <IoIosLogOut className='text-2xl' />
            <div className='flex flex-col flex-wrap gap-y-2.5'>
                <Link
                    className='text-sm font-semibold hover:text-red-500 hover:underline transition-all duration-300'
                    type="button"
                    to={"/"}
                    onClick={() => logout()}
                >
                    Logout
                </Link>
            </div>
        </div>
    );
}