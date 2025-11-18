import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../headersection/MainHader";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import { AllCategorie } from "../../context/CategoriesContext";
import { FaBuilding, FaStore, FaStoreAlt } from "react-icons/fa";

function FooterContact({ icon, title, email, phone, phonePath, emailPath }) {
    return (
        <div className="flex flex-row flex-wrap gap-x-8 w-full">
            {icon && <Link className="w-[10%]" to={"/"}>{icon}</Link>}
            <div className="flex flex-col flex-wrap gap-y-1.5 w-[80%]">
                {title && <b className="text-base font-semibold">{title}</b>}
                {phone && <span><Link className="text-base font-medium" to={`tel:${phonePath}`}>{phone}</Link></span>}
                {email && <span><Link className="text-base font-medium" to={`mailto:${emailPath}`}>{email}</Link></span>}
            </div>
        </div>
    );
}

function FooterImportanceLink({ title, items }) {
    return (
        <div className="flex flex-col flex-wrap w-full">
            <h4 className="text-base lg:text-lg font-semibold">{title}</h4>
            <ul className="flex flex-col flex-wrap gap-y-2.5 mt-5 px-4 w-full">
                {items && items.map((item, index) => (
                    <li className="list-disc" key={index}>
                        <Link className="text-sm lg:text-base font-medium" to={item.path}>{item.text}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}


function FooterSocialLink({ icon, path }) {
    return (
        <Link to={path}>{icon}</Link>
    );
}

export default function FooterSection() {
    const categories = useContext(AllCategorie);

    const { FaWhatsapp, AiOutlineMail, PiHouseLineLight, FaFacebook, FaFacebookMessenger, FaLinkedin, FaSkype, FaViber, FaTelegram, FaInstagram, FaXTwitter, TfiHeadphoneAlt } = ReactIcons;
    const [years, setYears] = useState(new Date().getFullYear());

    useEffect(() => {
        const updateYears = () => {
            setYears(new Date().getFullYear());
        };
        updateYears();
    }, []);

    return (
        <footer className="relative top-0 left-0 right-0 pt-5 lg:pt-10 w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <div className="flex flex-col flex-wrap pb-5 border-b border-gray-300 w-full">
                        <div className="grid grid-cols-1 lg:grid-cols-[25%_5%_70%] gap-x-5 w-full footer-content " style={{ backgroundImage: `url("/images/footer/map.png")` }}>
                            <div style={{alignItems:'center', justifyContent:'center', flex:1}} className="flex flex-col flex-wrap space-y-5 lg:space-y-10 w-full mt-5 sm:mb-10 ">
                                
                                <div className="flex flex-col  flex-wrap gap-y-1.5 lg:gap-y-3 w-full">
                                    {/* <h4 className="text-base lg:text-lg font-semibold">Contact Info</h4>
                                    <p className="text-sm g:text-base font-medium">Lorem ipsum dolor sit amet consectetur elit. Porro, fugit?</p> */}

                                    <div className="flex flex-row flex-wrap items-center gap-x-2.5 border-2 border-red-500 rounded-full p-3 px-10">
                                        <TfiHeadphoneAlt className="text-5xl font-bold" />
                                        <div className="flex flex-col ml-5" >
                                            <Link className="text-base font-medium" to={`tel:${"+ 123 456 789"}`}>+88-01934-123456</Link>
                                            <Link className="text-base font-medium" to={`tel:${"+ 123 456 789"}`}>+88-01934-000000</Link>
                                        </div>
                                    </div>
                                    <div className="flex flex-row flex-wrap items-center gap-x-2.5 border-2 border-red-500 rounded-full p-3 px-10">
                                        <FaStoreAlt className="text-5xl font-bold" />
                                        <div className="flex flex-col ml-5" >
                                            <Link className="text-base font-medium" style={{fontSize:10}} to={`tel:${"+ 123 456 789"}`}>Store Locator</Link>
                                            <Link className="text-base font-medium" style={{fontSize:24, fontWeight:'bold'}} to={`tel:${"+ 123 456 789"}`}>Find Our Store</Link>
                                        </div>
                                    </div>
                                    {/* <div className="flex flex-row flex-wrap justify-between items-center w-full">
                                        
                                        <Link className="py-2 px-4 border-2 border-red-500 rounded-full text-base font-medium" to={"/"}>
                                            Live Chat
                                        </Link>
                                    </div> */}
                                </div>
                            </div>
                            {/* <div className="hidden lg:flex flex-col flex-wrap w-full">
                                <Logo />
                                <div className="flex flex-col flex-wrap gap-y-6 mt-8 w-full">
                                    <FooterContact
                                        icon={<FaWhatsapp className="text-green-500 text-3xl" />}
                                        title={"Customer Care"}
                                        phone={"+ 123 456 789"}
                                        phonePath={"+ 123 456 789"}
                                        email={"care@clickmart.com"}
                                        emailPath={"care@clickmart.com"}
                                    />
                                    <FooterContact
                                        icon={<AiOutlineMail className="text-green-500 text-3xl" />}
                                        title={"To be a seller! Email Us"}
                                        phone={"+ 123 456 789"}
                                        phonePath={"+ 123 456 789"}
                                        email={"care@clickmart.com"}
                                        emailPath={"care@clickmart.com"}
                                    />
                                    <FooterContact
                                        icon={<AiOutlineMail className="text-green-500 text-3xl" />}
                                        title={"Corporate Sales Only"}
                                        phone={"+ 123 456 789"}
                                        phonePath={"+ 123 456 789"}
                                        email={"care@clickmart.com"}
                                        emailPath={"care@clickmart.com"}
                                    />
                                    <FooterContact
                                        icon={<AiOutlineMail className="text-green-500 text-3xl" />}
                                        title={"Retailer Only"}
                                        phone={"+ 123 456 789"}
                                        phonePath={"+ 123 456 789"}
                                        email={"care@clickmart.com"}
                                        emailPath={"care@clickmart.com"}
                                    />
                                    <FooterContact
                                        icon={<PiHouseLineLight className="text-green-500 text-[34px]" />}
                                        title={"2/1/E, Eden Center, Arambag, Motijheel, Dhaka-1000"}
                                    />
                                    <FooterContact
                                        icon={<AiOutlineMail className="text-green-500 text-3xl" />}
                                        title={"Email Us"}
                                        phone={"+ 123 456 789"}
                                        phonePath={"+ 123 456 789"}
                                        email={"care@clickmart.com"}
                                        emailPath={"care@clickmart.com"}
                                    />
                                </div>
                            </div> */}
                            <div></div>
                            <div className="grid  grid-cols-2 lg:grid-cols-4 gap-y-10 w-full">
                                <div className="flex flex-col flex-wrap w-full order-1">
                                    <FooterImportanceLink
                                        title={"Get to Know Us"}
                                        items={[
                                            { text: "About Us", path: "/" },
                                            { text: "Blog", path: "/" },
                                            { text: "Join With Us", path: "/" }
                                        ]}
                                    />
                                </div>
                                <div className="flex flex-col flex-wrap w-full order-3">
                                    <FooterImportanceLink 
                                        title={"Link’s"} 
                                        items={[
                                            { text: "News Room", path: "/" },
                                            { text: "Order Tracking", path: "/" },
                                            { text: "Press Conference", path: "/" }
                                        ]}
                                    />
                                </div>
                                <div className="flex flex-col flex-wrap w-full order-2">
                                    <FooterImportanceLink 
                                        title={"Our Commitment’s"}
                                        items={[
                                            { text: "Customer Protection", path: "/" },
                                            { text: "Pandemic Assistance", path: "/" },
                                            { text: "Shipping Company Assistance", path: "/" }
                                        ]} 
                                    />
                                </div>
                                
                                <div className="flex flex-col flex-wrap w-full order-6">
                                    <FooterImportanceLink 
                                        title={"Partnership Program"} 
                                        items={[
                                            { text: "Bank & Insourance", path: "/" },
                                            { text: "Cargo &Courios Service", path: "/" },
                                            { text: "Investor Relation", path: "/" },
                                        ]}
                                    />
                                </div>

                                <div className="flex flex-col flex-wrap w-full order-6">
                                    <FooterImportanceLink 
                                        title={"Business With Us"} 
                                        items={[
                                            { text: "Corporate Deals", path: "/" },
                                            { text: "Deals With Seller", path: "/" },
                                            { text: "Retailer Request on CMBL", path: "/" },
                                            { text: "Join Affiliate Program of CMBL", path: "/" },
                                            { text: "Sell on CLICKMART Bangladesh", path: "/" },
                                        ]}
                                    />
                                </div>
                                <div className="flex flex-col flex-wrap w-full order-4">
                                    <FooterImportanceLink 
                                        title={"Support"} 
                                        items={[
                                            { text: "Contract Us", path: "/" },
                                            { text: "Community", path: "/" },
                                            { text: "Find My Product", path: "/" },
                                            { text: "FAQ’s", path: "/" },
                                        ]}
                                    />
                                </div>
                                <div className="flex flex-col flex-wrap w-full order-5">
                                    <FooterImportanceLink title={"Shop By"} />
                                    <ul className="flex flex-col flex-wrap gap-y-2.5 px-4 w-full">
                                        {categories?.slice(0, 8).map((item) => (
                                            <li className="list-disc" key={item.id}>
                                                <Link className="text-sm lg:text-base font-medium" to={`shop/${item.category_slug}`} key={item.id}>{item.category_name}</Link>
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                                
                                <div className="flex flex-col flex-wrap w-full order-6">
                                    <FooterImportanceLink 
                                        title={"Legal Term's"} 
                                        items={[
                                            { text: "Terms of Use", path: "/" },
                                            { text: "Privacy Policy", path: "/" },
                                            { text: "Copyrights", path: "/" },
                                            { text: "Sequrity", path: "/" },
                                            { text: "Cookies Policy", path: "/" },
                                            { text: "Credit Policy", path: "/" },
                                            { text: "CM Points Policy", path: "/" },
                                            { text: "Cancelation Policy", path: "/" },
                                            { text: "Delivery Policy", path: "/" },
                                            { text: "EMI Policy", path: "/" },
                                            { text: "Exchange Policy", path: "/" },
                                            { text: "Happy Return Policy", path: "/" },
                                            { text: "Refund Policy", path: "/" },
                                            { text: "Warranty Policy", path: "/" },
                                            { text: "Facebook Data Deletion Instructions", path: "/" },
                                        ]}
                                    />
                                </div>
                            </div>
                            {/* <div className="flex flex-col flex-wrap space-y-5 lg:space-y-10 w-full mt-5">
                                <div className="felx flex-col flex-wrap w-full">
                                    <h4 className="text-base lg:text-lg font-semibold">Stay Connected</h4>
                                    <div className="flex flex-row flex-wrap gap-x-3.5 mt-5 w-full">
                                        <FooterSocialLink
                                            icon={<FaFacebook className="text-black text-2xl" />}
                                            path={""}
                                        />
                                        <FooterSocialLink
                                            icon={<FaFacebookMessenger className="text-black text-2xl" />}
                                            path={""}
                                        />
                                        <FooterSocialLink
                                            icon={<FaLinkedin className="text-black text-2xl" />}
                                            path={""}
                                        />
                                        <FooterSocialLink
                                            icon={<FaViber className="text-black text-2xl" />}
                                            path={""}
                                        />
                                        <FooterSocialLink
                                            icon={<FaInstagram className="text-black text-2xl" />}
                                            path={""}
                                        />
                                        <FooterSocialLink
                                            icon={<FaXTwitter className="text-black text-2xl" />}
                                            path={""}
                                        />
                                        <FooterSocialLink
                                            icon={<FaSkype className="text-black text-2xl" />}
                                            path={""}
                                        />
                                        <FooterSocialLink
                                            icon={<FaTelegram className="text-black text-2xl" />}
                                            path={""}
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col flex-wrap gap-y-1.5 lg:gap-y-3 w-full">
                                    <h4 className="text-base lg:text-lg font-semibold">Contact Info</h4>
                                    <p className="text-sm g:text-base font-medium">Lorem ipsum dolor sit amet consectetur elit. Porro, fugit?</p>
                                    <div className="flex flex-row flex-wrap justify-between items-center w-full">
                                        <div className="flex flex-row flex-wrap items-center gap-x-2.5">
                                            <TfiHeadphoneAlt className="text-5xl font-bold" />
                                            <Link className="text-base font-medium" to={`tel:${"+ 123 456 789"}`}>+ 123 456 789</Link>
                                        </div>
                                        <Link className="py-2 px-4 border-2 border-red-500 rounded-full text-base font-medium" to={"/"}>
                                            Live Chat
                                        </Link>
                                    </div>
                                    <div className="flex flex-row flex-wrap justify-between items-center mt-4 w-full">
                                        <Link className="block w-[46%]" to={"/"}>
                                            <img src="/images/footer/play-store.webp" alt="play-store" loading="lazy" decoding="async" />
                                        </Link>
                                        <Link className="block w-[46%]" to={"/"}>
                                            <img src="/images/footer/app-store.webp" alt="app-store" loading="lazy" decoding="async" />
                                        </Link>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                        <Link to={"/"} className="grid grid-cols-1 mt-5 w-full">
                            <img src="/images/footer/payment_footer.png" alt="payment_footer" loading="lazy" decoding="async" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-b border-gray-300 py-5 w-full">
                        <div className="felx flex-col flex-wrap w-full">
                            <h4 className="text-base lg:text-lg font-semibold text-center">Follow On</h4>
                            <div className="flex flex-row justify-center flex-wrap gap-x-3.5 mt-5 w-full">
                                <FooterSocialLink
                                    icon={<FaFacebook className="text-black text-2xl" />}
                                    path={""}
                                />
                                <FooterSocialLink
                                    icon={<FaFacebookMessenger className="text-black text-2xl" />}
                                    path={""}
                                />
                                <FooterSocialLink
                                    icon={<FaLinkedin className="text-black text-2xl" />}
                                    path={""}
                                />
                                <FooterSocialLink
                                    icon={<FaViber className="text-black text-2xl" />}
                                    path={""}
                                />
                                <FooterSocialLink
                                    icon={<FaInstagram className="text-black text-2xl" />}
                                    path={""}
                                />
                                <FooterSocialLink
                                    icon={<FaXTwitter className="text-black text-2xl" />}
                                    path={""}
                                />
                                <FooterSocialLink
                                    icon={<FaSkype className="text-black text-2xl" />}
                                    path={""}
                                />
                                <FooterSocialLink
                                    icon={<FaTelegram className="text-black text-2xl" />}
                                    path={""}
                                />
                            </div>
                        </div>

                        <div className="sm:hidden md:block" ></div>
                        <div className="sm:hidden md:block" ></div>

                        <div className="flex flex-col flex-wrap gap-y-1.5 lg:gap-y-3 w-full">
                            <h4 className="text-base lg:text-lg font-semibold text-center">Contact Info</h4>
                            
                            <div className="flex flex-row flex-wrap justify-center items-center w-full">
                                <Link className="block w-[40%]" to={"/"}>
                                    <img src="/images/footer/play-store.webp" alt="play-store" loading="lazy" decoding="async" />
                                </Link>
                                <Link className="block w-[40%]" to={"/"}>
                                    <img src="/images/footer/app-store.webp" alt="app-store" loading="lazy" decoding="async" />
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-row flex-wrap justify-between items-center py-5 w-full">
                        <p className="text-sm lg:text-base font-medium text-center">Copyright @{years} clickmart. All rights reserved</p>
                        <p className="text-sm lg:text-base font-medium text-center">
                            Trade License No. XXXXX {"    "} BIN No. XXX {"    "} TIN No. XXX {"    "} DBID No. XXX
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
