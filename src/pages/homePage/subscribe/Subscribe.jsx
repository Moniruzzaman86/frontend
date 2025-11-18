import React, { useContext, useEffect, useState } from "react";
import subscribeImg from "/images/subscribe/subscribe.png";
import { Link } from "react-router-dom";
import { FiSun } from "react-icons/fi";
import { FaMoon } from "react-icons/fa";
import { ThemeContext } from "../../../context/ThemContext";
import { textChange } from "../../../assets/lib/GoogleTranslate";


export default function Subscribe() {


    const { theme, toggleTheme } = useContext(ThemeContext);
    const [emailValue, setEmailValue] = useState("");

    useEffect(() => {
        const addScript = document.createElement("script");
        addScript.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        document.body.appendChild(addScript);

        window.googleTranslateElementInit = () => {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: "en",
                    includedLanguages: "en,bn",
                    autoDisplay: false,
                },
                "google_translate_element"
            );
        };
        addScript.onload = () => {
            textChange();
        };
        return () => {
            document.body.removeChild(addScript);
        };
    }, []);

    const handleEmail = (e) => {
        e.preventDefault();
    };

    return (
        <section className="hidden lg:block relative top-0 left-0 right-0 w-full mt-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="w-full relative pt-20 bg-[#EAF0FC] rounded">
                    <div className="grid grid-cols-[14%_74%_12%] relative w-full">
                        <div className="flex justify-center items-end w-full">
                            <div className="flex justify-center items-end w-full bg-white py-5">
                                <div className="flex justify-center items-center w-full">
                                    <span className={`${theme === "dark" ? "opacity-60" : "opacity-100"} text-black text-base font-medium px-1`}>
                                        Light
                                    </span>
                                    <div className="flex justify-center items-center w-[90%] py-2.5 bg-[#EEF5FF] rounded">
                                        <button className="px-8 py-2 rounded-full bg-[#84AEFF]" onClick={toggleTheme}>
                                            {theme === "light" ? (
                                                <FiSun className="text-xl font-bold" />
                                            ) : (
                                                <FaMoon className="text-xl font-bold" />
                                            )}
                                        </button>
                                    </div>
                                    <span className={`${theme === "light" ? "opacity-60" : "opacity-100"} flex justify-center items-center text-black text-base font-medium px-1`}>
                                        Dark
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-[45%_55%] relative rounded-xl bg-[#4977E5]">
                            <div className="relative top-0">
                                <img className="relative top-[-60px] w-[450px] object-cover" src={subscribeImg} alt="Subscribe" />
                            </div>
                            <div className="flex flex-col flex-wrap w-full text-white mt-10">
                                <h4 className="text-3xl font-medium pe-5">Subscribe to our newsletter to get updates to our latest collections</h4>
                                <p className="text-base font-normal mt-2.5">Get 20% off on your first order just by subscribing to our newsletter</p>
                                <form className="flex flex-col flex-wrap w-full" onSubmit={handleEmail}>
                                    <div className="flex flex-row flex-wrap justify-between items-center py-1.5 px-1.5 rounded-full w-[70%] border border-white bg-[#668DEA] relative">
                                        <input
                                            className="w-[74%] px-3.5 outline-none bg-transparent placeholder:text-white"
                                            type="email"
                                            name="email"
                                            placeholder="Enter your email"
                                            value={emailValue}
                                            onChange={(e) => setEmailValue(e.target.value)}
                                        />
                                        <button className="text-base font-medium bg-white text-black rounded-full px-3.5 py-2.5" type="submit">Subscribe</button>
                                    </div>
                                </form>
                                <div className="flex flex-col flex-wrap w-full">
                                    <p className="max-w-[58%] text-base font-normal">You will be able to unsubscribe at any time. Read our privacy policy <Link className="text-[#F48331]" to="/">here</Link>.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col flex-wrap justify-end items-end w-full overflow-hidden">
                            <div className="mx-auto w-[90%]" id="google_translate_element"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
