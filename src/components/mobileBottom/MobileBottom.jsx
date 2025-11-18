import React from "react";
import { Link } from "react-router-dom";
import { TiHome } from "react-icons/ti";
import { FaUserCircle } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";

export default function MobileBottom() {
    return (
        <section className="block lg:hidden fixed bottom-2 left-0 right-0 w-full z-[999]">
            <div className="max-w-screen-2xl container mx-auto px-2.5 w-full">
                <div className="flex flex-row flex-wrap justify-between items-center py-1 px-2.5 rounded w-full bg-gray-100 shadow-xl ">
                    <div className="flex flex-col flex-wrap py-2.5 px-4 rounded hover:bg-black hover:text-white transition-all duration-300">
                        <Link className="flex flex-col flex-wrap  justify-center items-center" to={"/"}>
                            <TiHome className="text-2xl" />
                            <span className="text-base font-medium">Home</span>
                        </Link>
                    </div>
                    <div className="flex flex-col flex-wrap py-2.5 px-4 rounded hover:bg-black hover:text-white transition-all duration-300">
                        <Link className="flex flex-col flex-wrap justify-center items-center" to={"/"}>
                            <FaRegHeart className="text-2xl" />
                            <span className="text-base font-medium">Whilist</span>
                        </Link>
                    </div>
                    <div className="flex flex-col flex-wrap py-2.5 px-4 rounded hover:bg-black hover:text-white transition-all duration-300">
                        <Link className="flex flex-col flex-wrap justify-center items-center" to={"/"}>
                            <FaUserCircle className="text-2xl" />
                            <span className="text-base font-medium">Profile</span>
                        </Link>
                    </div>
                    <div className="flex flex-col flex-wrap py-2.5 px-4 rounded hover:bg-black hover:text-white transition-all duration-300">
                        <Link className="flex flex-col flex-wrap justify-center items-center " to={"/"}>
                            <FiShoppingCart className="text-2xl" />
                            <span className="text-base font-medium">Cart</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}