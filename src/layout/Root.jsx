import { Outlet, ScrollRestoration } from "react-router-dom";
import FooterSection from "../components/footerSection/FooterSection";
import Header from "../components/shop/Header";
import { InstallBar } from "../components/shop/InstallApp";
import MobileNav from "../components/shop/MobileNav";

export default function Root() {
    return (
        <div className="shop min-h-screen w-full bg-white text-ink">
            <Header />
            <div className="min-h-[700px]">
                <Outlet />
                <ScrollRestoration />
            </div>
            <FooterSection />
            <InstallBar />
            <MobileNav />
        </div>
    );
}
