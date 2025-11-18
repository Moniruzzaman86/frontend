import React from "react";
import HeaderTopBar from "./HeaderTopBar";
import MainHeader from "./MainHader";
import HeaderTop from "../delowar/HeaderTop";

export default function HeaderSection() {
    return (
        <div>
            <HeaderTop />
            <header className="relative top-0 left-0 right-0 w-full z-[9999] h-[150px]">
                <div className="flex flex-col flex-wrap py-3 gap-y-2.5 w-full relative">
                    <HeaderTopBar />
                    <MainHeader />
                </div>
            </header>
        </div>
    );
}
