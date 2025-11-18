import React from "react";
import OtherLinkItem from "./OtherLinkItem";
import Img1 from "/images/other-link/img1.png";
import Img2 from "/images/other-link/img2.png";
import Img3 from "/images/other-link/img3.png";
import Img4 from "/images/other-link/img4.png";
import Img5 from "/images/other-link/img5.png";
import Img6 from "/images/other-link/img6.png";
import SupportItem from "./supportItem";
import { FaWhatsapp } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";

export default function OtherLink() {
    return (
        <section className="block w-full py-5 lg:py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <div className="grid grid-cols-3 xl:grid-cols-6 gap-2.5 w-full">
                        <OtherLinkItem imgPath={Img1} title={"Authorised Reseller"} />
                        <OtherLinkItem imgPath={Img2} title={"Authorised Reseller"} />
                        <OtherLinkItem imgPath={Img3} title={"Authorised Reseller"} />
                        <OtherLinkItem imgPath={Img4} title={"Authorised Reseller"} />
                        <OtherLinkItem imgPath={Img5} title={"Authorised Reseller"} />
                        <OtherLinkItem imgPath={Img6} title={"Authorised Reseller"} />
                    </div>
                    <div className="flex flex-row flex-wrap justify-center xl:justify-end items-center gap-5 w-full mt-10">
                        <SupportItem
                            icon={<FaWhatsapp size={34} />}
                            title={"Online Support"}
                            subtitle={"Get Support on WhatsApp"}
                        />
                        <SupportItem
                            icon={<FaWhatsapp size={34} />}
                            title={"Online Support"}
                            subtitle={"Get Support on WhatsApp"}
                        />
                        <SupportItem
                            icon={<IoMdSettings size={30} />}
                            title={"Online Support"}
                            subtitle={"Get Support on WhatsApp"}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}