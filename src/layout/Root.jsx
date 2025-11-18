import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import HeaderSection from "../components/headersection/HeaderSection";
import { ThemeContext } from "../context/ThemContext";
import FooterSection from "../components/footerSection/FooterSection";
import { IoArrowUpOutline } from "react-icons/io5";
import { ScrollRestoration } from "react-router-dom";
import Navbar from "./../components/homenew/Navbar";

function TopBottom() {
    const handleClickTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
    return (
        <button type="button" onClick={handleClickTop} className="flex flex-col justify-center items-center fixed bottom-4 right-4 w-[55px] h-[55px] rounded-full bg-yellow-500 cursor-pointer z-[9999]">
            <IoArrowUpOutline className="text-2xl text-white" />
        </button>
    );
}

export default function Root() {
    const { theme } = useContext(ThemeContext);
    return (
        <section className={`relative top-0 left-0 right-0 w-full ${theme === "light" ? "text-black bg-white" : "text-white bg-black"}`}>
            <Navbar />
            <div className="min-h-[700px]">
                <Outlet />
                <ScrollRestoration />
            </div>

            <FooterSection />
        </section>
    );
}
