import React from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../../assets/api/Api";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { IoIosArrowForward } from "react-icons/io";

export default function FeaturedSlider({ sliders }) {
    return (
        <div className="block w-full h-full min-h-full max-h-full">
            <Swiper
                slidesPerView={1}
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                className="block w-full h-full min-h-full max-h-full"
            >
                {sliders
                    .filter((slider) => slider.name === "FeaturedProducts")
                    .map((slider) => (
                        JSON.parse(slider.image).map((item, i) => (
                            <SwiperSlide key={`${slider.id}-${i}`}>
                                <Link
                                    className="flex flex-col flex-wrap px-2.5 lg:px-10 py-6 w-full overflow-hidden bg-gradient-to-r from-cyan-300 to-cyan-100 rounded h-full min-h-full max-h-full relative"
                                    to={"/"}
                                >
                                    <div className="text-black block w-full  lg:mt-14">
                                        <h4 className="text-xl lg:text-2xl font-semibold tracking-normal leading-normal">Discover The Best <br /> Weekly Offers</h4>
                                        <p className="mt-1 text-base font-medium tracking-normal leading-normal">Capture the entire scene with a <br /> 120 field of veiw.</p>
                                        <button className="flex flex-row items-center gap-x-1.5 bg-blue-500 rounded-full text-white px-3 text-center lg:px-6 py-2.5 mt-5 text-sm lg:text-base font-medium" type="button">
                                            Shop All Items
                                            <IoIosArrowForward className="text-xl font-bold" />
                                        </button>
                                    </div>
                                    <div className="bottom-0 absolute right-0 w-56 lg:w-96 h-32 lg:h-44">
                                        <img
                                            className="w-full"
                                            src={`${IMAGE_URL}${item}`}
                                            alt={item}
                                            loading="lazy"
                                            decoding="async"
                                            key={i}
                                        />
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))
                    ))}
            </Swiper>
        </div>
    );
}
