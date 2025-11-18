import React from "react";
import FooterSection from "../../components/footerSection/FooterSection";
import CartItem from "./CateItems";

export default function CartPage() {
    return (
        <section className="relative top-0 left-0 right-0 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <CartItem />
            </div>
        </section>
    );
}
